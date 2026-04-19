export default function PlannerBoard({ plan, onToggleSession }) {
  return (
    <div className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--panel)] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.18)]">

      {/* HEADER */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.35em] text-[color:var(--muted)]">
            Generated schedule
          </p>
          <h2 className="mt-1 text-xl font-semibold text-[color:var(--text)]">
            Study plan
          </h2>
        </div>

        <span className="text-2xl text-[color:var(--accent)] animate-pulse">
          ◌
        </span>
      </div>

      {/* EMPTY STATE */}
      {!plan.length ? (
        <p className="rounded-2xl border border-dashed border-[color:var(--border)] bg-[color:var(--surface)] p-4 text-sm text-[color:var(--muted)] text-center">
          Generate a plan to see your weekly layout.
        </p>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">

          {plan.map((day) => (
            <section
              key={day.date}
              className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 transition hover:scale-[1.01]"
            >

              {/* DAY HEADER */}
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--text)]">
                  {day.label}
                </h3>

                <span className="rounded-full border border-[color:var(--border)] bg-[color:var(--panel)] px-3 py-1 text-xs text-[color:var(--muted)]">
                  {day.totalHours}h
                </span>
              </div>

              {/* SESSIONS */}
              <div className="mt-4 space-y-3">

                {day.sessions.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-[color:var(--border)] bg-[color:var(--panel)] p-3 text-sm text-[color:var(--muted)] text-center">
                    Light day. Recovery mode.
                  </p>
                ) : (
                  day.sessions.map((session) => (
                    <button
                      key={session.key}
                      onClick={() => onToggleSession(session.key)}
                      className={`group flex w-full items-center justify-between gap-4 rounded-xl border p-3 text-left transition active:scale-[0.98] ${
                        session.done
                          ? "border-[color:var(--accent)] bg-[color:var(--accent-soft)]"
                          : "border-[color:var(--border)] bg-[color:var(--panel)] hover:border-[color:var(--accent)]"
                      }`}
                    >

                      {/* LEFT INFO */}
                      <div className="min-w-0">
                        <p
                          className={`truncate text-sm font-medium transition ${
                            session.done
                              ? "text-[color:var(--text)] line-through opacity-70"
                              : "text-[color:var(--text)]"
                          }`}
                        >
                          {session.subjectName}
                        </p>

                        <p className="text-xs text-[color:var(--muted)]">
                          Session {session.sessionNo}
                        </p>
                      </div>

                      {/* RIGHT STATUS */}
                      <div
                        className={`text-sm transition ${
                          session.done
                            ? "text-[color:var(--accent)]"
                            : "text-[color:var(--muted)] group-hover:text-[color:var(--accent)]"
                        }`}
                      >
                        {session.done ? "Completed ✓" : "Tap to complete"}
                      </div>

                    </button>
                  ))
                )}

              </div>
            </section>
          ))}

        </div>
      )}
    </div>
  );
}