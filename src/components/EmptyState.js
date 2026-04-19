import { useState } from "react";

export default function EmptyState({ onQuickStart }) {
  const [loading, setLoading] = useState(false);

  function handleStart() {
    if (!onQuickStart) return;

    setLoading(true);

    setTimeout(() => {
      onQuickStart();
      setLoading(false);
    }, 300);
  }

  return (
    <div className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--panel)] p-8 text-center shadow-[0_12px_40px_rgba(0,0,0,0.18)]">
      
      {/* ICON */}
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[color:var(--accent)] bg-[color:var(--surface)] text-2xl text-[color:var(--accent)] transition hover:scale-110">
        ◉
      </div>

      {/* TEXT */}
      <h2 className="text-2xl font-semibold text-[color:var(--text)]">
        Build your schedule
      </h2>

      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[color:var(--muted)]">
        Add subjects, set deadlines, generate the plan, and let the system learn your pace.
      </p>

      {/* ACTION BUTTON */}
      <div className="mt-6">
        <button
          onClick={handleStart}
          disabled={loading}
          className={`h-11 rounded-2xl px-6 text-sm font-medium text-white transition ${
            loading
              ? "bg-blue-400 opacity-70"
              : "bg-[color:var(--accent)] hover:opacity-90"
          }`}
        >
          {loading ? "Starting..." : "Quick start"}
        </button>
      </div>

      {/* ALT ACTION */}
      <p className="mt-4 text-xs text-[color:var(--muted)]">
        or manually add your subjects
      </p>
    </div>
  );
}