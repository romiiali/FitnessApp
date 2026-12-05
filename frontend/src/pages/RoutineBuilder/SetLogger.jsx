import { useState } from "react";
import NumberStepper from "../../components/ui/NumberStepper";
import RpeSelector from "./RpeSelector";
import RestTimer from "./RestTimer";
import { repsAverage } from "../../utils/calc";
import { rpeGrades } from "../../data/routine";

const quickSteps = [-1.25, 1.25, 5];

// Rendered with key={row.id} so the inputs reset when the exercise changes.
export default function SetLogger({
  row,
  setNumber,
  autoRest,
  restLeft,
  onSkipRest,
  lastLogged,
  onLog,
  onSkip,
}) {
  const [load, setLoad] = useState(row.load);
  const [reps, setReps] = useState(Math.round(repsAverage(row.reps)));
  const [rpe, setRpe] = useState(2);
  const [notes, setNotes] = useState("");

  const quickAdd = (amount) =>
    setLoad(Math.max(0, Math.round((Number(load) + amount) * 100) / 100));

  const handleLog = () => {
    onLog({ load, reps, rpeIndex: rpe, notes });
    setNotes("");
  };

  return (
    <section
      id="logger"
      className="min-w-0 scroll-mt-28 space-y-6 rounded-2xl border border-sky-200/70 bg-white/85 p-5 shadow-sm backdrop-blur-xl sm:p-6 xl:col-span-8"
    >
      <div className="flex flex-col justify-between gap-3 border-b border-sky-100 pb-4 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-700 text-xs font-bold text-white">03</div>
          <div>
            <h2 className="font-headline text-sm font-bold uppercase tracking-wider text-sky-700">
              Active Set Execution Logger
            </h2>
            <p className="text-xs text-slate-500">
              Live set capture for:{" "}
              <strong className="text-slate-800">
                {row.name} (Set {setNumber} of {row.sets})
              </strong>
            </p>
          </div>
        </div>
        <span
          className={`flex items-center gap-1.5 self-start rounded-full border px-3 py-1 text-[11px] font-bold md:self-auto ${
            lastLogged
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-slate-200 bg-slate-50 text-slate-500"
          }`}
        >
          <span className={`h-2 w-2 rounded-full ${lastLogged ? "bg-emerald-500" : "bg-slate-300"}`} />
          {lastLogged || "No sets logged yet"}
        </span>
      </div>

      <RestTimer secondsLeft={restLeft} onSkip={onSkipRest} />

      <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
        <div className="flex flex-col items-center rounded-xl border border-sky-200/80 bg-sky-50/60 p-4 sm:p-5">
          <span className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-600">
            Working Load (kg)
          </span>
          <NumberStepper value={load} onChange={setLoad} step={2.5} label="Load in kilograms" unit="Kilograms" />
          <div className="mt-4 flex items-center gap-2">
            {quickSteps.map((amount) => (
              <button
                key={amount}
                type="button"
                onClick={() => quickAdd(amount)}
                className="rounded-lg border border-sky-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-600 hover:bg-sky-100"
              >
                {amount > 0 ? "+" : "−"}
                {Math.abs(amount).toFixed(2).replace(/\.?0+$/, "")}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center rounded-xl border border-sky-200/80 bg-sky-50/60 p-4 sm:p-5">
          <span className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-600">
            Reps Completed
          </span>
          <NumberStepper value={reps} onChange={setReps} step={1} label="Repetitions completed" unit="Full Repetitions" />
          <div className="mt-4 text-xs font-semibold text-sky-700">Target Window: {row.reps} reps</div>
        </div>
      </div>

      <RpeSelector grades={rpeGrades} value={rpe} onChange={setRpe} />

      <div>
        <label htmlFor="bio-notes" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
          Athlete Biofeedback &amp; Mechanical Notes
        </label>
        <textarea
          id="bio-notes"
          rows="2"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. Shoulder felt stable on pause; slight bar deceleration on rep 7."
          className="w-full resize-none rounded-xl border border-sky-200 bg-sky-50/50 p-3.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      </div>

      <div className="flex flex-col-reverse items-stretch justify-end gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={onSkip}
          className="rounded-xl border border-sky-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-sky-50 hover:text-slate-900"
        >
          Skip Set
        </button>
        <button
          type="button"
          onClick={handleLog}
          className="flex items-center justify-center gap-2 rounded-xl bg-sky-700 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-sky-800"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-lg">done_all</span>
          {autoRest ? `Log & Start ${row.rest}s Rest` : "Log Set"}
        </button>
      </div>
    </section>
  );
}