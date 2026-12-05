import ProgressBar from "../../components/ui/ProgressBar";
import { percentOf } from "../../utils/calc";

export default function MacroCard({ label, consumed, target, unit = "g", color, percentColor = "text-sky-700" }) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-sky-200/60 bg-white/85 p-5 shadow-sm backdrop-blur-md">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</span>
        <span className={`text-xs font-bold ${percentColor}`}>{percentOf(consumed, target)}%</span>
      </div>
      <div className="mt-3">
        <div className="flex items-baseline gap-1.5">
          <span className="font-headline text-3xl font-extrabold text-slate-900">{consumed}</span>
          <span className="text-sm font-bold text-slate-400">/ {target}{unit}</span>
        </div>
        <p className="mt-1 text-xs font-medium text-slate-500">
          {Math.max(0, target - consumed)}{unit} to reach target
        </p>
      </div>
      <div className="mt-4">
        <ProgressBar value={consumed} max={target} label={label} color={color} className="h-2.5 bg-sky-100/80" />
      </div>
    </div>
  );
}