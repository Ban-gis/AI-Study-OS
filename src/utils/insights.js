export function buildInsights(subjects, plan, activityLog) {
  const safeSubjects = subjects || [];
  const safePlan = plan || [];
  const safeLog = activityLog || [];

  const totalSubjects = safeSubjects.length;

  const overloadedDays = safePlan.filter(
    (day) => (day.totalHours || 0) >= 5
  ).length;

  const emptyDays = safePlan.filter(
    (day) => (day.sessions || []).length === 0
  ).length;

  const doneCount = safeLog.filter((item) => item.type === "done").length;
  const skippedCount = safeLog.filter((item) => item.type === "skip").length;

  const completionBias = doneCount + skippedCount
    ? doneCount / (doneCount + skippedCount)
    : 0.5;

  const urgentSubjects = [...safeSubjects]
    .filter((subject) => subject.dueDate)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 3);

  // stronger behavioral intelligence
  const strongestPattern =
    completionBias > 0.6
      ? "You are showing strong consistency. The system can safely increase workload density."
      : completionBias < 0.4
      ? "Execution is unstable. Reduce daily load and rebuild momentum first."
      : "You are in a neutral zone. Stability is present but not optimized yet.";

  const pressureNote =
    overloadedDays > 2
      ? "High pressure detected. Multiple heavy days may cause burnout risk."
      : overloadedDays > 0
      ? `${overloadedDays} heavy day(s) detected. System is redistributing workload.`
      : "Workload is well balanced across the week.";

  const recoveryNote =
    emptyDays >= 3
      ? "Strong recovery capacity available. Use free days for revision or rest."
      : emptyDays > 0
      ? `${emptyDays} recovery day(s) available for flexibility.`
      : "No recovery buffer detected. Consider adding lighter days.";

  const urgencyScore = urgentSubjects.length;

  const urgencyNote =
    urgencyScore >= 3
      ? "Multiple urgent subjects detected. Prioritization required."
      : urgencyScore > 0
      ? "Some deadlines approaching. Focus scheduling will adapt."
      : "No urgent deadlines detected.";

  return {
    totalSubjects,
    overloadedDays,
    emptyDays,
    strongestPattern,
    pressureNote,
    recoveryNote,
    urgencyNote,
    urgentSubjects,
  };
}