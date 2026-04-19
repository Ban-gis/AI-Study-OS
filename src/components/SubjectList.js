import { useState } from "react";

export default function SubjectList({ subjects, onDelete }) {
  const [deletingId, setDeletingId] = useState(null);

  function handleDelete(id) {
    setDeletingId(id);

    setTimeout(() => {
      onDelete(id);
      setDeletingId(null);
    }, 200);
  }

  return (
    <div className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--panel)] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.18)]">

      {/* HEADER */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.35em] text-[color:var(--muted)]">
            Active workload
          </p>
          <h2 className="mt-1 text-xl font-semibold text-[color:var(--text)]">
            Subjects
          </h2>
        </div>

        <span className="text-2xl text-[color:var(--accent)] animate-pulse">
          ◼
        </span>
      </div>

      {/* EMPTY STATE */}
      {subjects.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-[color:var(--border)] bg-[color:var(--surface)] p-4 text-sm text-[color:var(--muted)] text-center">
          Add subjects to generate your study plan.
        </p>
      ) : (
        <div className="space-y-3">

          {subjects.map((subject) => {
            const progress =
              subject.hoursNeeded > 0
                ? Math.round(
                    (subject.completedHours / subject.hoursNeeded) * 100
                  )
                : 0;

            const isDeleting = deletingId === subject.id;

            return (
              <div
                key={subject.id}
                className={`rounded-2xl border bg-[color:var(--surface)] p-4 transition ${
                  isDeleting
                    ? "opacity-40 scale-[0.98]"
                    : "border-[color:var(--border)]"
                }`}
              >

                {/* TOP ROW */}
                <div className="flex items-start justify-between gap-4">

                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold text-[color:var(--text)]">
                      {subject.name}
                    </h3>

                    <p className="mt-1 text-sm text-[color:var(--muted)]">
                      {subject.completedHours}/{subject.hoursNeeded} hours completed
                    </p>
                  </div>

                  {/* DELETE */}
                  <button
                    onClick={() => handleDelete(subject.id)}
                    disabled={isDeleting}
                    className={`rounded-xl border px-3 py-2 text-sm transition ${
                      isDeleting
                        ? "border-red-400 text-red-400"
                        : "border-[color:var(--border)] text-[color:var(--muted)] hover:border-[color:var(--accent)] hover:text-[color:var(--text)]"
                    }`}
                  >
                    {isDeleting ? "Removing..." : "Delete"}
                  </button>

                </div>

                {/* PROGRESS BAR */}
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-[color:var(--track)]">
                  <div
                    className="h-full rounded-full bg-[color:var(--accent)] transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* FOOTER */}
                <div className="mt-3 flex items-center justify-between text-xs text-[color:var(--muted)]">
                  <span>Priority {subject.priority}</span>
                  <span className="transition">{progress}%</span>
                </div>

              </div>
            );
          })}

        </div>
      )}
    </div>
  );
}