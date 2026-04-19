export function computeGamification(subjects, plan) {
  const safeSubjects = subjects || [];
  const safePlan = plan || [];

  const totalHours = safeSubjects.reduce(
    (sum, s) => sum + (s.hoursNeeded || 0),
    0
  );

  const completedHours = safeSubjects.reduce(
    (sum, s) => sum + (s.completedHours || 0),
    0
  );

  const completionRate = totalHours
    ? Math.min(
        100,
        Math.max(0, Math.round((completedHours / totalHours) * 100))
      )
    : 0;

  // XP system (slightly more dynamic now)
  const baseXP = safeSubjects.reduce(
    (sum, s) => sum + (s.completedHours || 0) * 25,
    0
  );

  const planBonus = safePlan.reduce(
    (sum, day) => sum + (day.sessions?.length || 0) * 8,
    0
  );

  const consistencyBonus = completionRate > 0 ? completionRate * 2 : 0;

  const xp = Math.max(0, baseXP + planBonus + consistencyBonus);

  // Level scaling (slower, more meaningful progression)
  const level = Math.max(1, Math.floor(Math.sqrt(xp / 50)) + 1);

  const nextLevelXp = Math.pow(level, 2) * 50;
  const progressToNext = Math.min(
    100,
    Math.round((xp / nextLevelXp) * 100)
  );

  // Badges (more meaningful + less spammy)
  const badges = [];

  if (completionRate >= 10) badges.push("Starter Mind");
  if (completionRate >= 30) badges.push("Building Discipline");
  if (completionRate >= 60) badges.push("Momentum Mode");
  if (completionRate >= 85) badges.push("Elite Focus");
  if (completionRate >= 100) badges.push("Mastered Load");

  if (safePlan.length >= 5) badges.push("Planner Architect");

  const heavyDays = safePlan.filter(
    (d) => (d.sessions?.length || 0) >= 4
  ).length;

  if (heavyDays >= 3) badges.push("High Output Engine");

  return {
    xp,
    level,
    nextLevelXp,
    progressToNext,
    badges,
    completionRate,
  };
}