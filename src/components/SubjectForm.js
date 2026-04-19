import { Plus, CalendarDays, Gauge } from "lucide-react";
import { useState } from "react";

const emptyForm = {
  name: "",
  hoursNeeded: 3,
  dueDate: "",
  priority: 3,
};

export default function SubjectForm({ onAdd, dailyHours, setDailyHours }) {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [flash, setFlash] = useState(false);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function submit(e) {
    e.preventDefault();

    const name = form.name.trim();
    if (!name) {
      setFlash(true);
      setTimeout(() => setFlash(false), 500);
      return;
    }

    setLoading(true);

    setTimeout(() => {
      onAdd({
        name,
        hoursNeeded: Math.max(1, Number(form.hoursNeeded) || 1),
        dueDate: form.dueDate || "",
        priority: Number(form.priority) || 3,
      });

      setForm(emptyForm);
      setLoading(false);
    }, 300);
  }

  return (
    <form
      onSubmit={submit}
      className={`rounded-3xl border bg-slate-950/80 p-5 shadow-[0_12px_40px_rgba(0,0,0,0.35)] transition ${
        flash ? "border-red-500" : "border-slate-800"
      }`}
    >
      {/* HEADER */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
            Planner input
          </p>
          <h2 className="mt-1 text-xl font-semibold text-white">
            Add a subject
          </h2>
        </div>

        {/* DAILY HOURS */}
        <div className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-3 py-2">
          <Gauge className="h-4 w-4 text-blue-400" />
          <input
            type="number"
            min="1"
            max="12"
            value={dailyHours}
            onChange={(e) => setDailyHours(Number(e.target.value) || 4)}
            className="w-14 bg-transparent text-sm text-white outline-none"
          />
          <span className="text-sm text-slate-400">hrs/day</span>
        </div>
      </div>

      {/* INPUT GRID */}
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <input
          value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
          placeholder="Subject name"
          className="h-12 rounded-2xl border border-slate-800 bg-slate-900 px-4 text-white outline-none placeholder:text-slate-600 focus:border-blue-500/50"
        />

        <input
          type="number"
          min="1"
          max="60"
          value={form.hoursNeeded}
          onChange={(e) => updateField("hoursNeeded", e.target.value)}
          placeholder="Hours"
          className="h-12 rounded-2xl border border-slate-800 bg-slate-900 px-4 text-white outline-none placeholder:text-slate-600 focus:border-blue-500/50"
        />

        <input
          type="date"
          value={form.dueDate}
          onChange={(e) => updateField("dueDate", e.target.value)}
          className="h-12 rounded-2xl border border-slate-800 bg-slate-900 px-4 text-white outline-none focus:border-blue-500/50"
        />

        <select
          value={form.priority}
          onChange={(e) => updateField("priority", e.target.value)}
          className="h-12 rounded-2xl border border-slate-800 bg-slate-900 px-4 text-white outline-none focus:border-blue-500/50"
        >
          <option value="1">Priority 1</option>
          <option value="2">Priority 2</option>
          <option value="3">Priority 3</option>
          <option value="4">Priority 4</option>
          <option value="5">Priority 5</option>
        </select>
      </div>

      {/* ACTIONS */}
      <div className="mt-4 flex flex-wrap items-center gap-3">

        <button
          type="submit"
          disabled={loading}
          className={`inline-flex h-11 items-center gap-2 rounded-2xl px-5 text-sm font-medium text-white transition ${
            loading
              ? "bg-blue-400 opacity-70"
              : "bg-blue-500 hover:bg-blue-400"
          }`}
        >
          <Plus className="h-4 w-4" />
          {loading ? "Adding..." : "Add subject"}
        </button>

        <div className="flex items-center gap-2 text-sm text-slate-500">
          <CalendarDays className="h-4 w-4 text-blue-400" />
          Deadlines guide the schedule automatically
        </div>

      </div>

      {/* ERROR FEEDBACK */}
      {flash && (
        <p className="mt-3 text-sm text-red-400">
          Subject name is required
        </p>
      )}
    </form>
  );
}