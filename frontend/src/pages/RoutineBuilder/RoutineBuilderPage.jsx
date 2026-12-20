import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { arrayMove } from "@dnd-kit/sortable";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import useFetch from "../../hooks/useFetch";
import { getRoutine, createRoutine, updateRoutine } from "../../services/routineService";
import { createWorkoutLog } from "../../services/workoutLogService";
import { listExercises } from "../../services/exerciseService";
import Skeleton from "../../components/ui/Skeleton";
import ErrorState from "../../components/ui/ErrorState";
import Breadcrumbs from "../../components/layout/Breadcrumbs";
import CoachNote from "../../components/data-display/CoachNote";
import RoutineMetaForm from "./RoutineMetaForm";
import RoutineMatrix from "./RoutineMatrix";
import SetLogger from "./SetLogger";
import SessionAnalytics from "./SessionAnalytics";
import LiveChecklist from "./LiveChecklist";
import EmptyState from "../../components/ui/EmptyState";
import { loadBalance, repsAverage, estimateCalories } from "../../utils/calc";
import { todayISO } from "../../utils/date";
import { routineDefaults, rpeGrades } from "../../data/routine";
import { coachMessages } from "../../data/user";
import PageContainer from "../../components/layout/PageContainer";

const nextId = (rows) => Math.max(0, ...rows.map((r) => r.id)) + 1;
const coachNote = coachMessages.find((m) => m.page === "builder");
const emptyMeta = { ...routineDefaults, title: "", muscles: [] };
const emptyLive = { startedAt: null, done: {} };

// The running session lives in localStorage (with the user id) so a refresh in the gym loses nothing.
function readLive(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

function writeLive(key, value) {
  try {
    if (value.startedAt) localStorage.setItem(key, JSON.stringify(value));
    else localStorage.removeItem(key);
  } catch (error) {
    // Storage blocked: the session simply ends on refresh.
  }
}

// API row -> shape the old matrix understands
const fromApiRow = (r) => ({
  id: r.rowId,
  exerciseId: r.exerciseId,
  name: r.name,
  muscle: r.muscleGroup,
  muscleGroup: r.muscleGroup,
  cue: "",
  group: String(r.muscleGroup || "").toLowerCase(),
  sets: r.sets,
  reps: r.reps,
  load: r.load,
  rpe: r.rpe,
  rest: r.rest,
});

// matrix row -> shape stored in the API
const toApiRow = (r, index) => ({
  rowId: index + 1,
  exerciseId: r.exerciseId ?? null,
  name: r.name,
  muscleGroup: r.muscleGroup || r.muscle || "",
  sets: Number(r.sets),
  reps: repsAverage(r.reps),
  load: Number(r.load),
  rpe: Number(r.rpe),
  rest: Number(r.rest),
});

export default function RoutineBuilderPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [meta, setMeta] = useState(emptyMeta);
  const [rows, setRows] = useState([]);
  const [history, setHistory] = useState([]);
  const [saving, setSaving] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [errors, setErrors] = useState([]);

  // Snapshot of what is saved on the server (or the empty start for /new)
  const savedSnapshot = useRef(JSON.stringify({ meta: emptyMeta, rows: [] }));

  const { loading, error, refetch } = useFetch(
    async (signal) => {
      if (!id) return null; // /new: start empty
      const routine = await getRoutine(id, { signal });
      const loadedMeta = {
        title: routine.title,
        category: routine.category,
        coach: routine.coach,
        defaultRest: routine.defaultRest,
        muscles: routine.muscles,
      };
      const loadedRows = routine.rows.map(fromApiRow);
      setMeta(loadedMeta);
      setRows(loadedRows);
      savedSnapshot.current = JSON.stringify({ meta: loadedMeta, rows: loadedRows });
      return routine;
    },
    [id]
  );

  // Exercise Bank: the club library plus exercises members added
  const bankFetch = useFetch((signal) => listExercises({ signal }), []);
  const bank = bankFetch.data || [];

  // Live session (saved in the browser)
  const liveKey = `fit99-live-${user.id}-${id || "new"}`;
  const [live, setLive] = useState(() => readLive(liveKey) || emptyLive);

  useEffect(() => {
    setLive(readLive(liveKey) || emptyLive);
  }, [liveKey]);

  const updateLive = (next) => {
    setLive(next);
    writeLive(liveKey, next);
  };

  // Only for this visit
  const [session, setSession] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [autoRest, setAutoRest] = useState(true);
  const [restLeft, setRestLeft] = useState(0);

  const activeRow = rows.find((r) => r.id === activeId) || rows[0];
  const loggedForActive = activeRow ? session.filter((s) => s.rowId === activeRow.id) : [];
  const setNumber = loggedForActive.length + 1;
  const last = session[session.length - 1];

  // Rest countdown: ticks once per second
  useEffect(() => {
    if (restLeft <= 0) return;
    const timer = setTimeout(() => setRestLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [restLeft]);

  // ---- Meta ----
  const updateMeta = (patch) => setMeta({ ...meta, ...patch });

  // ---- Matrix rows ----
  const updateRow = (rowId, field, value) =>
    setRows(rows.map((r) => (r.id === rowId ? { ...r, [field]: value } : r)));

  const moveRow = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= rows.length) return;
    const copy = [...rows];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setRows(copy);
  };

  // Drag and drop: move the dragged row to where it was dropped.
  const reorderRows = (activeId, overId) => {
    const from = rows.findIndex((r) => r.id === activeId);
    const to = rows.findIndex((r) => r.id === overId);
    if (from < 0 || to < 0) return;
    setRows(arrayMove(rows, from, to));
  };

  const duplicateRow = (rowId) => {
    const index = rows.findIndex((r) => r.id === rowId);
    const copy = [...rows];
    copy.splice(index + 1, 0, { ...rows[index], id: nextId(rows) });
    setRows(copy);
    showToast("Movement duplicated");
  };

  const deleteRow = (rowId) => {
    setRows(rows.filter((r) => r.id !== rowId));
    showToast("Movement removed");
  };

  const autoOrder = () => {
    setRows([...rows].sort((a, b) => b.rpe - a.rpe));
    showToast("Ordered by fatigue (hardest first)");
  };

  const insertFromBank = (bankIndex) => {
    const item = bank[bankIndex];
    if (!item) return;
    const defaults = item.defaults || {};
    setRows([
      ...rows,
      {
        id: nextId(rows),
        exerciseId: item.id,
        name: item.name,
        muscle: item.muscleGroup,
        muscleGroup: item.muscleGroup,
        cue: item.cue || "",
        group: String(item.muscleGroup || "").toLowerCase(),
        sets: defaults.sets ?? 3,
        reps: defaults.reps ?? "8 - 10",
        load: defaults.load ?? 0,
        rpe: defaults.rpe ?? 8,
        rest: defaults.rest ?? meta.defaultRest,
      },
    ]);
    showToast(`${item.name} added`);
  };

  // ---- Live session: checkboxes ----
  const markDone = (row, number, values) => {
    const key = `${row.id}-${number}`;
    updateLive({
      startedAt: live.startedAt || new Date().toISOString(),
      done: {
        ...live.done,
        [key]: values || { load: Number(row.load), reps: Math.round(repsAverage(row.reps)) },
      },
    });
  };

  const toggleSet = (row, number) => {
    const key = `${row.id}-${number}`;
    if (live.done[key]) {
      const { [key]: removed, ...rest } = live.done;
      updateLive({ ...live, done: rest });
    } else {
      markDone(row, number);
    }
  };

  const discardSession = () => updateLive(emptyLive);

  const startLogging = () => {
    if (!live.startedAt) updateLive({ ...live, startedAt: new Date().toISOString() });
    document.getElementById("live-session")?.scrollIntoView({ behavior: "smooth" });
  };

  const finishWorkout = async () => {
    const sets = [];
    rows.forEach((row) => {
      for (let number = 1; number <= Number(row.sets); number += 1) {
        const doneSet = live.done[`${row.id}-${number}`];
        if (doneSet) {
          sets.push({
            exerciseId: row.exerciseId ?? null,
            name: row.name,
            muscleGroup: row.muscleGroup || row.muscle || "",
            load: doneSet.load,
            reps: doneSet.reps,
          });
        }
      }
    });

    if (sets.length === 0) {
      showToast("Complete at least one set first.", "error");
      return;
    }

    const minutes = Math.round((Date.now() - new Date(live.startedAt).getTime()) / 60000);
    const durationMin = Math.max(1, minutes);
    const weightKg = user.targets?.weightKg || 75;

    // Only the routine title is copied, never a routineId (deleting a routine would delete the log).
    const log = {
      userId: user.id,
      date: todayISO(),
      routineTitle: meta.title.trim() || "Untitled workout",
      durationMin,
      calories: estimateCalories(durationMin, weightKg),
      sets,
    };

    setFinishing(true);
    try {
      await createWorkoutLog(log);
      updateLive(emptyLive);
      showToast("Workout saved", "success");
      navigate("/dashboard");
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setFinishing(false);
    }
  };

  // ---- Set logging (SetLogger) ----
  const recordSet = (data, skipped) => {
    const entry = {
      rowId: activeRow.id,
      name: activeRow.name,
      set: setNumber,
      skipped,
      ...data,
    };
    const nextSession = [...session, entry];
    setSession(nextSession);

    if (!skipped) {
      setHistory([...history, { ...entry, date: new Date().toISOString() }]);
      if (autoRest) setRestLeft(activeRow.rest);
      // A set logged here also ticks its checkbox.
      markDone(activeRow, setNumber, {
        load: Number(data.load) || Number(activeRow.load),
        reps: Number(data.reps) || Math.round(repsAverage(activeRow.reps)),
      });
    }

    const doneForRow = nextSession.filter((s) => s.rowId === activeRow.id).length;
    if (doneForRow >= activeRow.sets) {
      const next = rows[rows.findIndex((r) => r.id === activeRow.id) + 1];
      if (next) {
        setActiveId(next.id);
        showToast(`${activeRow.name} done. Next: ${next.name}`);
      } else {
        showToast("Workout complete!");
      }
    } else {
      showToast(skipped ? `Set ${setNumber} skipped` : `Set ${setNumber} logged`);
    }
  };

  const logSet = ({ load, reps, rpeIndex, notes }) =>
    recordSet({ load, reps, rpe: rpeGrades[rpeIndex].label, notes }, false);

  const skipSet = () => recordSet({}, true);

  // ---- Save routine ----
  const validate = () => {
    const list = [];
    if (!meta.title.trim()) list.push("Routine title is required.");
    if (rows.length === 0) list.push("Add at least one movement.");
    rows.forEach((r) => {
      if (r.sets < 1 || r.sets > 10) list.push(`${r.name}: sets must be 1-10.`);
      if (r.load < 0) list.push(`${r.name}: load cannot be negative.`);
      if (r.rpe < 1 || r.rpe > 10) list.push(`${r.name}: RPE must be 1-10.`);
      if (r.rest < 0 || r.rest > 600) list.push(`${r.name}: rest must be 0-600 s.`);
    });
    return list;
  };

  const hasChanges = useMemo(
    () => JSON.stringify({ meta, rows }) !== savedSnapshot.current,
    [meta, rows]
  );

  const saveRoutine = async () => {
    const problems = validate();
    setErrors(problems);
    if (problems.length > 0) return;

    // No id in the body: json-server creates it.
    const body = {
      userId: user.id,
      title: meta.title.trim(),
      category: meta.category,
      coach: meta.coach,
      defaultRest: meta.defaultRest,
      muscles: meta.muscles,
      rows: rows.map(toApiRow),
    };

    setSaving(true);
    try {
      if (id) await updateRoutine(id, body);
      else await createRoutine(body);
      showToast("Routine saved", "success");
      navigate("/routine-builder");
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSaving(false);
    }
  };

  const lastLogged = last
    ? last.skipped
      ? `Set ${last.set} skipped`
      : `Set ${last.set} logged · ${last.load} kg × ${last.reps}`
    : "";

  if (loading) {
    return (
      <PageContainer className="space-y-4">
        <Skeleton shape="title" />
        <Skeleton shape="card" />
      </PageContainer>
    );
  }

  if (error) {
    return (
      <PageContainer>
        <ErrorState
          message={error.status === 404 ? "This routine was not found." : error.message}
          onRetry={refetch}
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer className="space-y-8">
      {/* Title + actions */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <Breadcrumbs
            className="mb-1"
            items={[{ label: "Workouts", to: "/exercises" }, { label: "Custom Builder" }, { label: "Log & Build Workout" }]}
          />
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-headline text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Log &amp; Build Workout
            </h1>
            <span className="rounded-full border border-sky-200 bg-sky-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-sky-700">
              Active Editor
            </span>
            {hasChanges && (
              <span
                role="status"
                className="rounded-full border border-amber-200 bg-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-800"
              >
                Unsaved changes
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Design the session, tune loads and rest, then log each set live.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={saveRoutine}
            disabled={saving}
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-sky-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-sky-50 disabled:opacity-60"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-base text-sky-700">save</span>
            {saving ? "Saving…" : "Save routine"}
          </button>
          <button
            type="button"
            onClick={startLogging}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-sky-700 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-sky-800"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-base">play_arrow</span>
            Start Live Logging
          </button>
        </div>
      </div>

      <RoutineMetaForm meta={meta} onChange={updateMeta} validation={loadBalance(rows)} />

      {errors.length > 0 && (
        <ul role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800">
          {errors.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}

      <div className="grid grid-cols-1 items-start gap-6 lg:gap-8 xl:grid-cols-12">
        <RoutineMatrix
          rows={rows}
          bank={bank}
          activeId={activeRow?.id}
          onChangeRow={updateRow}
          onMove={moveRow}
          onDuplicate={duplicateRow}
          onDelete={deleteRow}
          onSelect={setActiveId}
          onAutoOrder={autoOrder}
          onInsert={insertFromBank}
          onReorder={reorderRows}
        />

        {activeRow ? (
          <SetLogger
            key={activeRow.id}
            row={activeRow}
            setNumber={setNumber}
            autoRest={autoRest}
            restLeft={restLeft}
            onSkipRest={() => setRestLeft(0)}
            lastLogged={lastLogged}
            onLog={logSet}
            onSkip={skipSet}
          />
        ) : (
          <div className="rounded-2xl border border-sky-200/70 bg-white/85 shadow-sm xl:col-span-8">
            <EmptyState icon="edit_note" message="Add a movement to start logging sets." />
          </div>
        )}

        <aside className="space-y-6 xl:sticky xl:top-24 xl:col-span-4 xl:self-start">
          <SessionAnalytics rows={rows} autoRest={autoRest} onAutoRestChange={setAutoRest} />
          {coachNote && (
            <CoachNote
              initials={coachNote.initials}
              name={coachNote.coach}
              role={coachNote.tag}
              text={coachNote.text}
            />
          )}
        </aside>
      </div>

      {rows.length > 0 && (
        <LiveChecklist
          rows={rows}
          done={live.done}
          startedAt={live.startedAt}
          finishing={finishing}
          onToggle={toggleSet}
          onFinish={finishWorkout}
          onDiscard={discardSession}
        />
      )}
    </PageContainer>
  );
}