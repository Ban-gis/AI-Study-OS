import { useState, useEffect } from "react";

export default function FocusBanner({ title, description, action }) {
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(25 * 60); // 25 min

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          clearInterval(interval);
          setIsRunning(false);
          alert("Focus session complete ✅");
          return 25 * 60;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  function formatTime(t) {
    const m = Math.floor(t / 60);
    const s = t % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function toggleTimer() {
    setIsRunning((prev) => !prev);
  }

  function resetTimer() {
    setIsRunning(false);
    setTime(25 * 60);
  }

  return (
    <div className="rounded-3xl border border-[color:var(--border)] bg-[linear-gradient(135deg,var(--surface),var(--panel))] p-6 shadow-[0_12px_40px_rgba(0,0,0,0.18)]">
      
      {/* LABEL */}
      <p className="text-[11px] uppercase tracking-[0.35em] text-[color:var(--muted)]">
        Focus mode
      </p>

      {/* TITLE */}
      <h2 className="mt-2 text-2xl font-semibold text-[color:var(--text)]">
        {title}
      </h2>

      {/* DESCRIPTION */}
      <p className="mt-3 max-w-2xl text-sm leading-6 text-[color:var(--muted)]">
        {description}
      </p>

      {/* TIMER */}
      <div className="mt-6 flex items-center gap-4">
        <div className="text-3xl font-bold text-[color:var(--accent)]">
          {formatTime(time)}
        </div>

        <button
          onClick={toggleTimer}
          className={`h-10 rounded-xl px-4 text-sm font-medium text-white transition ${
            isRunning
              ? "bg-red-500 hover:opacity-90"
              : "bg-[color:var(--accent)] hover:opacity-90"
          }`}
        >
          {isRunning ? "Pause" : "Start"}
        </button>

        <button
          onClick={resetTimer}
          className="h-10 rounded-xl border border-[color:var(--border)] px-4 text-sm text-[color:var(--text)] transition hover:border-[color:var(--accent)]"
        >
          Reset
        </button>
      </div>

      {/* EXTRA ACTION SLOT */}
      {action && (
        <div className="mt-5">
          {action}
        </div>
      )}
      
    </div>
  );
}