import ProgressBar from "../../components/ui/ProgressBar";
import { percentOf } from "../../utils/calc";
import { hydration } from "../../data/meals";

export default function HydrationTracker() {
  const { consumedL, targetL, lastLoggedMl } = hydration;
  const percent = percentOf(consumedL, targetL);
  const remainingMl = Math.round((targetL - consumedL) * 1000);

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
          {consumedL.toFixed(1)}L / {targetL.toFixed(1)}L ({percent}%)
        </span>
      </div>
      <ProgressBar
        value={consumedL}
        max={targetL}
        label="Hydration"
        color="bg-gradient-to-r from-sky-400 to-cyan-500"
        className="h-2.5 bg-sky-100/80"
      />
      <div className="flex items-center justify-between pt-1">
        <span className="text-xs font-medium text-slate-500">{remainingMl} ml to daily hydration goal</span>
        <span className="text-xs font-bold text-sky-700">+{lastLoggedMl} ml logged</span>
      </div>
    </div>
  );
}
