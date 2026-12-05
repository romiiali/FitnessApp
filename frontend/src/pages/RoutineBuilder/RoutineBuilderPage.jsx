import { useEffect, useState } from "react";
import useLocalStorage from "../../hooks/useLocalStorage";
import useToast from "../../hooks/useToast";
import Toast from "../../components/ui/Toast";
import CoachNote from "../../components/data-display/CoachNote";
import RoutineMetaForm from "./RoutineMetaForm";
import RoutineMatrix from "./RoutineMatrix";
import SetLogger from "./SetLogger";
import SessionAnalytics from "./SessionAnalytics";
import EmptyState from "../../components/ui/EmptyState";
import { loadBalance } from "../../utils/calc";
import { routineDefaults, initialRows, exerciseBank, rpeGrades } from "../../data/routine";
import { coachMessages } from "../../data/user";
import PageContainer from "../../components/layout/PageContainer";


const nextId = (rows) => Math.max(0, ...rows.map((r) => r.id)) + 1;
const coachNote = coachMessages.find((m) => m.page === "builder");

export default function RoutineBuilderPage() {
  // Saved in the browser (localStorage)
  const [meta, setMeta] = useLocalStorage("fit99-routine-meta", routineDefaults);
  const [rows, setRows] = useLocalStorage("fit99-routine-rows", initialRows);
  const [templates, setTemplates] = useLocalStorage("fit99-routine-templates", []);
  const [history, setHistory] = useLocalStorage("fit99-workout-history", []);

  // Only for this visit
  const [session, setSession] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [autoRest, setAutoRest] = useState(true);
  const [restLeft, setRestLeft] = useState(0);
  const { message, showToast } = useToast();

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
  const updateRow = (id, field, value) =>
    setRows(rows.map((r) => (r.id === id ? { ...r, [field]: value } : r)));

  const moveRow = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= rows.length) return;
    const copy = [...rows];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setRows(copy);
  };

  const duplicateRow = (id) => {
    const index = rows.findIndex((r) => r.id === id);
    const copy = [...rows];
    copy.splice(index + 1, 0, { ...rows[index], id: nextId(rows) });
    setRows(copy);
    showToast("Movement duplicated");
  };

  const deleteRow = (id) => {
    setRows(rows.filter((r) => r.id !== id));
    showToast("Movement removed");
  };

  const autoOrder = () => {
    setRows([...rows].sort((a, b) => b.rpe - a.rpe));
    showToast("Ordered by fatigue (hardest first)");
  };

  const insertFromBank = (bankIndex) => {
    const item = exerciseBank[bankIndex];
    setRows([...rows, { ...item, id: nextId(rows), rest: meta.defaultRest }]);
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

  // ---- Header buttons ----
  const saveTemplate = () => {
    setTemplates([...templates, { id: Date.now(), meta, rows, savedAt: new Date().toISOString() }]);
    showToast("Routine template saved");
  };

  const startLogging = () =>
    document.getElementById("logger")?.scrollIntoView({ behavior: "smooth" });

  const lastLogged = last
    ? last.skipped
      ? `Set ${last.set} skipped`
      : `Set ${last.set} logged · ${last.load} kg × ${last.reps}`
    : "";

  return (
    <PageContainer className="space-y-8">
      {/* Title + actions */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <nav aria-label="Breadcrumb" className="mb-1 flex items-center gap-1.5 text-xs text-slate-400">
            <a className="transition-colors hover:text-sky-600" href="/exercises">Workouts</a>
            <span aria-hidden="true" className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span>Custom Builder</span>
            <span aria-hidden="true" className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="font-semibold text-slate-800">Log &amp; Build Workout</span>
          </nav>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-headline text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Log &amp; Build Workout
            </h1>
            <span className="rounded-full border border-sky-200 bg-sky-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-sky-700">
              Active Editor
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Design the session, tune loads and rest, then log each set live.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={saveTemplate}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-sky-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-sky-50"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-base text-sky-700">bookmark_add</span>
            Save as Routine Template
          </button>
          <button
            type="button"
            onClick={startLogging}
            className="flex items-center justify-center gap-2 rounded-xl bg-sky-700 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-sky-800"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-base">play_arrow</span>
            Start Live Logging
          </button>
        </div>
      </div>

      <RoutineMetaForm meta={meta} onChange={updateMeta} validation={loadBalance(rows)} />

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

      <Toast message={message} />
    </PageContainer>
  );
}