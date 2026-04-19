function toDateOnly(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function diffDays(a, b) {
  const ms = toDateOnly(b) - toDateOnly(a);
  return Math.ceil(ms / 86400000);
}

function formatISO(date) {
  return date.toISOString().split("T")[0];
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function urgencyScore(subject, today) {
  const dueOffset = subject.dueDate
    ? diffDays(today, new Date(subject.dueDate))
    : 999;

  const dueSoonScore =
    dueOffset === 999 ? 0 : Math.max(0, 10 - clamp(dueOffset, 0, 10));

  return subject.priority * 3 + dueSoonScore + (subject.missed ? 4 : 0);
}

export function generatePlan(subjects, options = {}) {
  const today = toDateOnly(new Date());
  const dailyHours = options.dailyHours ?? 4;

  if (!subjects.length) return [];

  const maxDueOffset = subjects.reduce((max, subject) => {
    if (!subject.dueDate) return max;
    const offset = diffDays(today, new Date(subject.dueDate));
    return Math.max(max, offset);
  }, 0);

  const range = Math.max(7, maxDueOffset + 1);

  const days = Array.from({ length: range }, (_, i) => {
    const date = addDays(today, i);
    return {
      date: formatISO(date),
      label: date.toLocaleDateString(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric",
      }),
      totalHours: 0,
      sessions: [],
      loadScore: 0,
    };
  });

  const sessions = [];

  subjects.forEach((subject) => {
    const effort = Math.max(1, Number(subject.hoursNeeded) || 1);
    const urgency = urgencyScore(subject, today);

    for (let i = 0; i < effort; i += 1) {
      sessions.push({
        key: `${subject.id}-${i + 1}`,
        subjectId: subject.id,
        subjectName: subject.name,
        sessionNo: i + 1,
        dueDate: subject.dueDate || null,
        urgency,
        done: false,
      });
    }
  });

  sessions.sort((a, b) => {
    if (b.urgency !== a.urgency) return b.urgency - a.urgency;
    if (a.dueDate && b.dueDate)
      return new Date(a.dueDate) - new Date(b.dueDate);
    return a.sessionNo - b.sessionNo;
  });

  const subjectLoad = new Map();

  for (const session of sessions) {
    const dueOffset = session.dueDate
      ? clamp(diffDays(today, new Date(session.dueDate)), 0, range - 1)
      : range - 1;

    let bestDay = 0;
    let bestScore = Infinity;

    for (let d = 0; d <= dueOffset; d++) {
      const day = days[d];

      const subjectKey = `${session.subjectId}-${d}`;
      const subjectAlreadyAssigned = subjectLoad.get(subjectKey) || 0;

      const overloadPenalty = Math.max(0, day.totalHours - dailyHours);
      const balancePenalty = day.loadScore * 0.9;
      const repetitionPenalty = subjectAlreadyAssigned * 1.5;
      const urgencyBias = Math.max(0, dueOffset - d) * 0.2;

      const capacityPenalty =
        day.totalHours >= dailyHours ? 10 : 0;

      const score =
        balancePenalty +
        overloadPenalty * 5 +
        repetitionPenalty +
        urgencyBias +
        capacityPenalty;

      if (score < bestScore) {
        bestScore = score;
        bestDay = d;
      }
    }

    const picked = days[bestDay];

    picked.sessions.push(session);
    picked.totalHours += 1;

    // load tracking (important for balance stability)
    picked.loadScore += session.urgency;

    subjectLoad.set(
      `${session.subjectId}-${bestDay}`,
      (subjectLoad.get(`${session.subjectId}-${bestDay}`) || 0) + 1
    );
  }

  return days;
}

export function mergePlanCompletion(newPlan, previousPlan = []) {
  const previousDone = new Map();

  previousPlan.forEach((day) => {
    day.sessions.forEach((session) => {
      previousDone.set(session.key, session.done);
    });
  });

  return newPlan.map((day) => ({
    ...day,
    sessions: day.sessions.map((session) => ({
      ...session,
      done: previousDone.get(session.key) ?? false,
    })),
  }));
}

export function rebuildAfterMiss(subjects, missedHours = 1, dailyHours = 4) {
  return generatePlan(
    subjects.map((subject) => ({
      ...subject,
      hoursNeeded: Math.max(
        1,
        Number(subject.hoursNeeded) + missedHours
      ),
    })),
    { dailyHours }
  );
}