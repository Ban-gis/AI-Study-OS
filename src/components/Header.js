import { useState, useEffect } from "react";
import { BrainCircuit, MoonStar, Sparkles } from "lucide-react";

export default function Header() {
  const [time, setTime] = useState(new Date());
  const [themePulse, setThemePulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  function triggerPulse() {
    setThemePulse(true);
    setTimeout(() => setThemePulse(false), 600);
  }

  return (
    <header
      onClick={triggerPulse}
      className={`sticky top-0 z-50 border-b border-slate-800/80 bg-black/80 backdrop-blur-xl transition ${
        themePulse ? "shadow-[0_0_40px_rgba(59,130,246,0.25)]" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">

        {/* LEFT */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-500/30 bg-slate-900 shadow-[0_0_30px_rgba(59,130,246,0.18)]">
            <BrainCircuit className="h-6 w-6 text-blue-400" />
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
              AI Study OS
            </p>

            <h1 className="text-lg font-semibold">
              <span className="text-white">Bangis</span>{" "}
              <span className="text-blue-400">Tech</span>
            </h1>
          </div>
        </div>

        {/* CENTER STATUS */}
        <div className="hidden items-center gap-2 rounded-full border border-slate-800 bg-slate-950 px-4 py-2 text-sm text-slate-300 md:flex">
          <Sparkles className="h-4 w-4 text-blue-400 animate-pulse" />

          <span>
            {time.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>

          <span className="text-slate-600">•</span>
          <span>System active</span>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-2 text-slate-400">
          <MoonStar className="h-4 w-4 text-blue-400 animate-pulse" />
          <span className="text-sm">
            {/* Black / White / Grey / Blue */}
          </span>
        </div>

      </div>
    </header>
  );
}