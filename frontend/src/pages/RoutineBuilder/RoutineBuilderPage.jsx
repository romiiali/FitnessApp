import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import useFetch from "../../hooks/useFetch";
import { getRoutine, createRoutine, updateRoutine } from "../../services/routineService";
import Skeleton from "../../components/ui/Skeleton";
import ErrorState from "../../components/ui/ErrorState";
import Breadcrumbs from "../../components/layout/Breadcrumbs";
import CoachNote from "../../components/data-display/CoachNote";
import RoutineMetaForm from "./RoutineMetaForm";
import RoutineMatrix from "./RoutineMatrix";
import SetLogger from "./SetLogger";
import SessionAnalytics from "./SessionAnalytics";
import EmptyState from "../../components/ui/EmptyState";
import { loadBalance, repsAverage } from "../../utils/calc";
import { routineDefaults, exerciseBank, rpeGrades } from "../../data/routine";
import { coachMessages } from "../../data/user";
import PageContainer from "../../components/layout/PageContainer";

const nextId = (rows) => Math.max(0, ...rows.map((r) => r.id)) + 1;
const coachNote = coachMessages.find((m) => m.page === "builder");
const emptyMeta = { ...routineDefaults, title: "", muscles: [] };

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
    const item = exerciseBank[bankIndex];
    setRows([
      ...rows,
      { ...item, id: nextId(rows), muscleGroup: item.muscle, rest: meta.defaultRest },
    ]);
    showToast(`${item.name} added`);
  };

  // ---- Set logging ----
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

  const startLogging = () =>
    document.getElementById("logger")?.scrollIntoView({ behavior: "smooth" });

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
          activeId={activeRow?.id}
          onChangeRow={updateRow}
          onMove={moveRow}
          onDuplicate={duplicateRow}
          onDelete={deleteRow}
          onSelect={setActiveId}
          onAutoOrder={autoOrder}
          onInsert={insertFromBank}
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
    </PageContainer>
  );
}