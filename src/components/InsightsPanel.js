import { useState } from "react";

export default function InsightsPanel({
  insights,
  gamification,
  streak,
  autoRepairNote,
}) {
  const [expanded, setExpanded] = useState(false);

  function pulseText(text) {
    return text?.length ? text : "No data yet — system is learning...";
  }

  const visibleInsights = expanded
    ? [
        insights.strongestPattern,
        insights.pressureNote,
        insights.recoveryNote,
        autoRepairNote,
      ]
    : [
        insights.strongestPattern,
        insights.pressureNote,
      ];

  return (
    <div className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--panel)] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.18)]">
      
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.35em] text-[color:var(--muted)]">
            Memory + behavior
          </p>
          <h2 className="mt-1 text-xl font-semibold text-[color:var(--text)]">
            Live system insights
          </h2>
        </div>

        <button
          onClick={() => setExpanded((p) => !p)}
          className="text-xs text-[color:var(--accent)] hover:underline"
        >
          {expanded ? "Collapse" : "Expand"}
        </button>
      </div>

      {/* INSIGHTS */}
      <div className="mt-4 space-y-3 text-sm">
        {visibleInsights.map((item, i) => (
          <div
            key={i}
            className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 text-[color:var(--muted)] transition hover:scale-[1.01] hover:border-[color:var(--accent)]"
          >
            {pulseText(item)}
          </div>
        ))}
      </div>

      {/* GAMIFICATION */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 transition hover:scale-[1.02]">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[color:var(--muted)]">
            Level
          </p>
          <p className="mt-2 text-2xl font-semibold text-[color:var(--text)] animate-pulse">
            {gamification.level}
          </p>
        </div>

        <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 transition hover:scale-[1.02]">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[color:var(--muted)]">
            XP
          </p>
          <p className="mt-2 text-2xl font-semibold text-[color:var(--text)]">
            {gamification.xp}
          </p>
        </div>
      </div>

      {/* BADGES */}
      <div className="mt-5 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[color:var(--muted)]">
          Badges
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {gamification.badges.length ? (
            gamification.badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-[color:var(--border)] bg-[color:var(--panel)] px-3 py-1 text-xs text-[color:var(--text)] transition hover:border-[color:var(--accent)] hover:scale-[1.05]"
              >
                {badge}
              </span>
            ))
          ) : (
            <span className="text-sm text-[color:var(--muted)]">
              No badges yet. Start completing sessions.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}