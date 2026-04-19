import { useState } from "react";

export default function ControlPanel({
  onGenerate,
  onReset,
  onClearAll,
  subjectCount,
  planDays,
}) {
  const [loading, setLoading] = useState(null); // "generate" | "reset" | "clear"

  function handleAction(type, fn) {
    if (loading) return; // prevent spam clicks

    setLoading(type);

    setTimeout(() => {
      fn();
      setLoading(null);
    }, 300); // small delay = feels alive
  }

  return (
    <div className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--panel)] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.18)]">
      
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.35em] text-[color:var(--muted)]">
            Engine controls
          </p>
          <h2 className="mt-1 text-xl font-semibold text-[color:var(--text)]">
            Plan control
          </h2>
        </div>

        {/* BUTTONS */}
        <div className="flex flex-wrap gap-3">
          
          <button
            onClick={() => handleAction("generate", onGenerate)}
            disabled={loading !== null}
            className={`h-11 rounded-2xl px-5 text-sm font-medium text-white transition ${
              loading === "generate"
                ? "bg-blue-400 opacity-70"
                : "bg-[color:var(--accent)] hover:opacity-90"
            }`}
          >
            {loading === "generate" ? "Generating..." : "Generate"}
          </button>

          <button
            onClick={() => handleAction("reset", onReset)}
            disabled={loading !== null}
            className={`h-11 rounded-2xl border px-5 text-sm font-medium transition ${
              loading === "reset"
                ? "border-blue-400 text-blue-400"
                : "border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text)] hover:border-[color:var(--accent)]"
            }`}
          >
            {loading === "reset" ? "Resetting..." : "Reset plan"}
          </button>

          <button
            onClick={() => handleAction("clear", onClearAll)}
            disabled={loading !== null}
            className={`h-11 rounded-2xl border px-5 text-sm font-medium transition ${
              loading === "clear"
                ? "border-red-400 text-red-400"
                : "border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text)] hover:border-[color:var(--danger)] hover:text-[color:var(--danger)]"
            }`}
          >
            {loading === "clear" ? "Clearing..." : "Clear all"}
          </button>

        </div>
      </div>

      {/* STATS */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 transition hover:scale-[1.02]">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[color:var(--muted)]">
            Subjects
          </p>
          <p className="mt-2 text-2xl font-semibold text-[color:var(--text)]">
            {subjectCount}
          </p>
        </div>

        <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 transition hover:scale-[1.02]">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[color:var(--muted)]">
            Plan days
          </p>
          <p className="mt-2 text-2xl font-semibold text-[color:var(--text)]">
            {planDays}
          </p>
        </div>
      </div>
    </div>
  );
}