import ProgressBar from "../../components/ui/ProgressBar";
import { percentOf } from "../../utils/calc";
import { nutritionTargets } from "../../data/meals";

export default function EnergyCard() {
  const { consumed, target } = nutritionTargets.calories;
  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-sky-200/60 bg-white/85 p-5 shadow-sm backdrop-blur-md">
      <div className="pointer-events-none absolute -bottom-4 -right-4 h-28 w-28 rounded-full bg-sky-200/30 blur-2xl" />
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Daily Energy Budget</span>
        <span className="rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-sky-700">
          {percentOf(consumed, target)}%
        </span>
      </div>
      <div className="mt-3">
        <div className="flex items-baseline gap-1.5">
          <span className="font-headline text-3xl font-extrabold tracking-tight text-slate-900">
            {consumed.toLocaleString()}
          </span>
          <span className="text-sm font-bold text-slate-400">/ {target.toLocaleString()} kcal</span>
        </div>
        <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-emerald-600">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {target - consumed} kcal remaining
        </p>
      </div>
      <div className="mt-4">
        <ProgressBar
          value={consumed}
          max={target}
          label="Daily energy"
          color="bg-gradient-to-r from-sky-400 to-cyan-500"
          className="h-2.5 bg-sky-100/80"
        />
      </div>
    </div>
  );
}