import ProgressBar from "../../components/ui/ProgressBar";
import { percentOf } from "../../utils/calc";

const buttonClass =
  "min-h-[44px] rounded-xl border border-sky-200 px-4 text-xs font-bold text-sky-700 hover:bg-sky-50 disabled:opacity-50";

export default function HydrationTracker({ consumedMl, targetMl, lastMl, busy, onAdd, onUndo }) {
  const percent = percentOf(consumedMl, targetMl);
  const remainingMl = Math.max(0, targetMl - consumedMl);

  return (
    <div className="space-y-3 rounded-2xl border border-sky-200/60 bg-white/85 p-5 shadow-sm backdrop-blur-md">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
            <span aria-hidden="true" className="material-symbols-outlined text-[19px]">water_drop</span>
          </div>
          <h3 className="font-headline text-base font-bold text-slate-900">Hydration Tracker</h3>
        </div>
        <span className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-sky-700">
          {(consumedMl / 1000).toFixed(2)}L / {(targetMl / 1000).toFixed(1)}L ({percent}%)
        </span>
      </div>
      <ProgressBar
        value={consumedMl}
        max={targetMl}
        label="Hydration"
        color="bg-gradient-to-r from-sky-400 to-cyan-500"
        className="h-2.5 bg-sky-100/80"
      />
      <div className="flex items-center justify-between pt-1">
        <span className="text-xs font-medium text-slate-500">{remainingMl} ml to daily hydration goal</span>
        {lastMl > 0 && <span className="text-xs font-bold text-sky-700">+{lastMl} ml logged</span>}
      </div>
      <div className="flex flex-wrap gap-2 pt-1">
        <button type="button" className={buttonClass} disabled={busy} onClick={() => onAdd(250)}>
          +250 ml
        </button>
        <button type="button" className={buttonClass} disabled={busy} onClick={() => onAdd(500)}>
          +500 ml
        </button>
        <button type="button" className={buttonClass} disabled={busy || lastMl === 0} onClick={onUndo}>
          Undo
        </button>
      </div>
    </div>
  );
}