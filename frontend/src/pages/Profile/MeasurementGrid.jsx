import TrendText from "../../components/data-display/TrendText";
import { measurements } from "../../data/user";

export default function MeasurementGrid() {
  return (
    <div className="space-y-4 rounded-2xl border border-sky-200/70 bg-white/85 p-6 shadow-sm backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-sky-700">straighten</span>
          <h3 className="font-headline text-base font-bold text-slate-900">Tape Circumferences (cm)</h3>
        </div>
        <span className="text-[10px] font-bold uppercase text-slate-400">Calibrated Monthly</span>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        {measurements.map((m) => (
          <div key={m.label} className="rounded-xl border border-sky-100 bg-white/90 p-3.5">
            <span className="block text-[11px] text-slate-400">{m.label}</span>
            <span className="font-headline text-lg font-bold text-slate-900">{m.value.toFixed(1)} cm</span>
            <TrendText className="mt-0.5">{m.change}</TrendText>
          </div>
        ))}
      </div>
    </div>
  );
}