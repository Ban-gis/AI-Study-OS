import { useState } from "react";

export default function StatCard({ label, value, hint }) {
  const [pulse, setPulse] = useState(false);

  function triggerPulse() {
    setPulse(true);
    setTimeout(() => setPulse(false), 400);
  }

  return (
    <div
      onClick={triggerPulse}
      className={`rounded-3xl border border-[color:var(--border)] bg-[color:var(--panel)] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.18)] transition cursor-default ${
        pulse ? "scale-[1.02] border-[color:var(--accent)]" : ""
      }`}
    >
      {/* LABEL */}
      <p className="text-sm text-[color:var(--muted)]">{label}</p>

      {/* VALUE */}
      <div className="mt-2 flex items-end justify-between gap-3">
        <h3 className="text-3xl font-semibold text-[color:var(--text)] transition">
          {value}
        </h3>

        {/* tiny pulse dot */}
        <span
          className={`h-2 w-2 rounded-full bg-[color:var(--accent)] transition ${
            pulse ? "scale-150 opacity-100" : "opacity-40"
          }`}
        />
      </div>

      {/* HINT */}
      <p className="mt-3 text-sm text-[color:var(--muted)] transition">
        {hint}
      </p>
    </div>
  );
}