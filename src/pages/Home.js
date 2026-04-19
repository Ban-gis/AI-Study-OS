import { useEffect, useMemo, useState } from "react";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import SubjectForm from "../components/SubjectForm";
import SubjectList from "../components/SubjectList";
import PlannerBoard from "../components/PlannerBoard";
import ControlPanel from "../components/ControlPanel";
import EmptyState from "../components/EmptyState";
import FocusBanner from "../components/FocusBanner";
import InsightsPanel from "../components/InsightsPanel";
import ActivityFeed from "../components/ActivityFeed";
import { clearState, loadState, saveState } from "../utils/storage";
import { generatePlan, mergePlanCompletion } from "../utils/scheduler";
import { computeGamification } from "../utils/gamification";
import { buildInsights } from "../utils/insights";

function makeId() {
  return (
    crypto?.randomUUID?.() ||
    `${Date.now()}-${Math.random()}`
  ).toString();
}

const defaultState = {
  subjects: [],
  plan: [],
  dailyHours: 4,
  activityLog: [],
};

export default function Home() {
  const [subjects, setSubjects] = useState(defaultState.subjects);
  const [plan, setPlan] = useState(defaultState.plan);
  const [dailyHours, setDailyHours] = useState(defaultState.dailyHours);
  const [activityLog, setActivityLog] = useState(defaultState.activityLog);

  /* ======================
     LOAD STATE
  ====================== */
  useEffect(() => {
    const saved = loadState();
    if (!saved) return;

    setSubjects(saved.subjects || []);
    setPlan(saved.plan || []);
    setDailyHours(saved.dailyHours ?? 4);
    setActivityLog(saved.activityLog || []);
  }, []);

  /* ======================
     SAVE STATE
  ====================== */
  useEffect(() => {
    saveState({ subjects, plan, dailyHours, activityLog });
  }, [subjects, plan, dailyHours, activityLog]);

  /* ======================
     LOG SYSTEM
  ====================== */
  function logActivity(type, text) {
    setActivityLog((prev) => [
      {
        id: makeId(),
        type,
        text,
        at: new Date().toISOString(),
      },
      ...prev,
    ]);
  }

  /* ======================
     SUBJECT OPS
  ====================== */
  function addSubject(payload) {
    if (!payload?.name?.trim()) return;

    const newSubject = {
      id: makeId(),
      name: payload.name.trim(),
      hoursNeeded: payload.hoursNeeded,
      completedHours: 0,
      dueDate: payload.dueDate || "",
      priority: payload.priority,
      missed: false,
      createdAt: new Date().toISOString(),
    };

    setSubjects((prev) => [...prev, newSubject]);
    logActivity("add", `Added ${newSubject.name}`);
  }

  function deleteSubject(id) {
    setSubjects((prev) => {
      const removed = prev.find((s) => s.id === id);

      if (removed) {
        logActivity("delete", `Removed ${removed.name}`);
      }

      return prev.filter((s) => s.id !== id);
    });

    setPlan((prev) =>
      prev
        .map((day) => ({
          ...day,
          sessions: day.sessions.filter(
            (s) => s.subjectId !== id
          ),
        }))
        .filter((day) => day.sessions.length > 0)
    );
  }

  /* ======================
     PLAN GENERATION
  ====================== */
  function generateStudyPlan() {
    const fresh = generatePlan(subjects, { dailyHours });

    setPlan((prev) => mergePlanCompletion(fresh, prev));
    logActivity("generate", "Generated study plan");
  }

  function resetPlan() {
    const fresh = generatePlan(subjects, { dailyHours });

    setPlan(fresh);
    logActivity("reset", "Reset study plan");
  }

  function clearEverything() {
    clearState();

    setSubjects([]);
    setPlan([]);
    setDailyHours(4);
    setActivityLog([]);
  }

  /* ======================
     SESSION TOGGLE FIXED CORE
  ====================== */
  function toggleSession(sessionKey) {
    setPlan((prevPlan) => {
      let targetSession = null;

      const updatedPlan = prevPlan.map((day) => ({
        ...day,
        sessions: day.sessions.map((s) => {
          if (s.key !== sessionKey) return s;

          targetSession = s;
          return { ...s, done: !s.done };
        }),
      }));

      if (targetSession) {
        setSubjects((prevSubjects) =>
          prevSubjects.map((subject) => {
            if (subject.id !== targetSession.subjectId)
              return subject;

            const delta = targetSession.done ? -1 : 1;

            const updatedCompleted = Math.max(
              0,
              subject.completedHours + delta
            );

            return {
              ...subject,
              completedHours: updatedCompleted,
              missed: updatedCompleted < subject.completedHours,
            };
          })
        );

        logActivity(
          targetSession.done ? "undo" : "done",
          `${targetSession.subjectName} session ${targetSession.sessionNo} ${targetSession.done ? "undone" : "completed"}`
        );
      }

      return updatedPlan;
    });
  }

  function autoRepair() {
    const adjusted = generatePlan(subjects, {
      dailyHours: Math.max(2, dailyHours - 1),
    });

    setPlan((prev) => mergePlanCompletion(adjusted, prev));
    logActivity("repair", "Auto-repair activated");
  }

  /* ======================
     DERIVED STATE
  ====================== */
  const gamification = useMemo(
    () => computeGamification(subjects, plan),
    [subjects, plan]
  );

  const insights = useMemo(
    () => buildInsights(subjects, plan, activityLog),
    [subjects, plan, activityLog]
  );

  const stats = useMemo(() => {
    const totalSubjects = subjects.length;

    const totalHours = subjects.reduce(
      (sum, s) => sum + (s.hoursNeeded || 0),
      0
    );

    const completedHours = subjects.reduce(
      (sum, s) => sum + (s.completedHours || 0),
      0
    );

    const remainingHours = Math.max(
      0,
      totalHours - completedHours
    );

    return {
      totalSubjects,
      totalHours,
      completedHours,
      remainingHours,
      planDays: plan.length,
    };
  }, [subjects, plan]);

  /* ======================
     UI
  ====================== */
  return (
    <div className="min-h-screen bg-[color:var(--bg)] text-[color:var(--text)] transition-colors">

      <Header />

      <main className="mx-auto max-w-7xl px-4 py-6 lg:px-8">

        <FocusBanner
          title={
            gamification.level >= 4
              ? "Strong execution rhythm detected"
              : "Start small. Build momentum."
          }
          description={
            gamification.level >= 4
              ? "System is optimizing your workload distribution."
              : "Add subjects and generate your first plan."
          }
          action={
            <button
              onClick={autoRepair}
              className="rounded-2xl bg-[color:var(--accent)] px-5 py-3 text-sm font-medium text-white"
            >
              Auto-repair
            </button>
          }
        />

        {/* STATS */}
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Subjects" value={stats.totalSubjects} />
          <StatCard label="Total hours" value={stats.totalHours} />
          <StatCard
            label="Completed"
            value={`${stats.completedHours}h`}
          />
          <StatCard
            label="Remaining"
            value={`${stats.remainingHours}h`}
          />
        </div>

        {/* MAIN LAYOUT */}
        <div className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">

          {/* LEFT */}
          <div className="space-y-6">

            <SubjectForm
              onAdd={addSubject}
              dailyHours={dailyHours}
              setDailyHours={setDailyHours}
            />

            <ControlPanel
              onGenerate={generateStudyPlan}
              onReset={resetPlan}
              onClearAll={clearEverything}
              subjectCount={subjects.length}
              planDays={plan.length}
            />

            {subjects.length === 0 ? (
              <EmptyState />
            ) : (
              <PlannerBoard
                plan={plan}
                onToggleSession={toggleSession}
              />
            )}

          </div>

          {/* RIGHT */}
          <div className="space-y-6">

            <SubjectList
              subjects={subjects}
              onDelete={deleteSubject}
            />

            <InsightsPanel
              insights={insights}
              gamification={gamification}
              streak={activityLog.length}
              autoRepairNote="System adapts to missed workload automatically"
            />

            <ActivityFeed activityLog={activityLog} />

          </div>

        </div>
      </main>
    </div>
  );
}