import { useState } from "react";

export default function ActivityFeed({ activityLog }) {
  const [expanded, setExpanded] = useState(false);

  const visibleLogs = expanded ? activityLog : activityLog.slice(0, 5);

  function clearLogs() {
    // temporary (we’ll wire this properly later from parent)
    alert("Hook this to clear activityLog from Home.jsx");
  }

  return (
    <div className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--panel)] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.18)]">
      
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.35em] text-[color:var(--muted)]">
            System activity
          </p>
          <h2 className="mt-1 text-xl font-semibold text-[color:var(--text)]">
            Live log
          </h2>
        </div>

        {activityLog.length > 0 && (
          <button
            onClick={clearLogs}
            className="text-xs text-[color:var(--muted)] hover:text-red-400 transition"
          >
            Clear
          </button>
        )}
      </div>

      {/* CONTENT */}
      <div className="mt-4 space-y-3">
        {activityLog.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-[color:var(--border)] bg-[color:var(--surface)] p-4 text-sm text-[color:var(--muted)] text-center">
            No activity yet.
          </p>
        ) : (
          visibleLogs.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 text-sm text-[color:var(--muted)] transition hover:border-[color:var(--accent)] hover:scale-[1.01]"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="truncate">{item.text}</span>

                <span className="text-xs text-[color:var(--muted)] whitespace-nowrap">
                  {new Date(item.at).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* FOOTER ACTION */}
      {activityLog.length > 5 && (
        <div className="mt-4 text-center">
          <button
            onClick={() => setExpanded((prev) => !prev)}
            className="text-sm text-[color:var(--accent)] hover:underline"
          >
            {expanded ? "Show less" : "View all activity"}
          </button>
        </div>
      )}
    </div>
  );
}