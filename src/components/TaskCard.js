import { useState } from "react";

export default function TaskCard({ task, onToggle }) {
  const [animating, setAnimating] = useState(false);

  function handleClick() {
    setAnimating(true);

    setTimeout(() => {
      onToggle(task.key);
      setAnimating(false);
    }, 150);
  }

  return (
    <button
      onClick={handleClick}
      className={`w-full rounded-2xl border p-4 text-left transition-all duration-200 ${
        task.done
          ? "border-[color:var(--accent)] bg-[color:var(--accent-soft)]"
          : "border-[color:var(--border)] bg-[color:var(--surface)] hover:border-[color:var(--accent)]"
      } ${animating ? "scale-[0.98] opacity-80" : "scale-100"}`}
    >
      {/* TOP ROW */}
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h3
            className={`truncate text-sm font-semibold ${
              task.done
                ? "text-[color:var(--text)] line-through opacity-70"
                : "text-[color:var(--text)]"
            }`}
          >
            {task.subjectName}
          </h3>

          <p className="text-xs text-[color:var(--muted)]">
            Session {task.sessionNo}
          </p>
        </div>

        <div
          className={`text-xs font-medium transition ${
            task.done
              ? "text-[color:var(--accent)]"
              : "text-[color:var(--muted)]"
          }`}
        >
          {task.done ? "Done ✓" : "Tap"}
        </div>
      </div>

      {/* BOTTOM INFO */}
      <div className="mt-3 flex items-center justify-between text-xs text-[color:var(--muted)]">
        <span>
          {task.dueDate ? `Due: ${task.dueDate}` : "No deadline"}
        </span>

        <span
          className={`rounded-full px-2 py-1 text-[10px] border ${
            task.done
              ? "border-[color:var(--accent)] text-[color:var(--accent)]"
              : "border-[color:var(--border)]"
          }`}
        >
          {task.urgency > 20 ? "HIGH" : "NORMAL"}
        </span>
      </div>
    </button>
  );
}