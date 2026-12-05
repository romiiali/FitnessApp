import ProgressBar from "../../components/ui/ProgressBar";
import ToggleSwitch from "../../components/ui/ToggleSwitch";
import {
  totalTonnage,
  totalRestSeconds,
  plannedMinutes,
  workloadDensity,
  fatigueDistribution,
} from "../../utils/calc";
import { groupLabels, sessionDefaults } from "../../data/routine";

const barColors = ["bg-sky-500", "bg-sky-400", "bg-sky-300", "bg-sky-200"];

export default function SessionAnalytics({ rows, autoRest, onAutoRestChange }) {
  const tonnage = Math.round(totalTonnage(rows));
  const restMinutes = Math.round(totalRestSeconds(rows) / 60);
  const fatigue = fatigueDistribution(rows);

  return (
    <div className="space-y-5 rounded-2xl border border-sky-200/70 bg-white/85 p-5 shadow-sm backdrop-blur-xl sm:p-6">
      <div className="flex items-center justify-between border-b border-sky-100 pb-3">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="material-symbols-outlined text-xl text-sky-700">analytics</span>
          <h3 className="font-headline text-base font-bold text-slate-900">Session Analytics</h3>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Live Estimation</span>
      </div>

      <div className="space-y-1 rounded-xl border border-sky-100 bg-sky-50/70 p-4">
        <div className="flex items-center justify-between text-[11px] font-medium uppercase text-slate-600">
          <span>Total Estimated Tonnage</span>
          <span aria-hidden="true" className="material-symbols-outlined text-lg text-sky-500">fitness_center</span>
        </div>
        <div className="font-headline text-3xl font-black text-sky-700">
          {tonnage.toLocaleString()} <span className="text-lg font-bold text-slate-400">kg</span>
        </div>
        <div className="text-[11px] font-semibold text-emerald-600">{sessionDefaults.tonnageChange}</div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Planned Duration</div>
          <div className="font-headline text-lg font-extrabold text-slate-900">
            {plannedMinutes(rows)} <span className="text-xs font-bold text-slate-400">mins</span>
          </div>
          <div className="flex items-center gap-0.5 text-[10px] font-semibold text-emerald-600">
            <span aria-hidden="true" className="material-symbols-outlined text-xs">schedule</span>
            {restMinutes}m rest total
          </div>
        </div>
        <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Workload Density</div>
          <div className="font-headline text-lg font-extrabold text-slate-900">
            {workloadDensity(rows).toFixed(1)} <span className="text-xs font-bold text-slate-400">kg/m</span>
          </div>
          <div className="flex items-center gap-0.5 text-[10px] font-semibold text-sky-700">
            <span aria-hidden="true" className="material-symbols-outlined text-xs">speed</span>
            High Intensity
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700">Muscle Fatigue Distribution</span>
          <span className="text-[11px] font-semibold text-sky-700">Share of sets</span>
        </div>
        <div className="space-y-3 text-xs">
          {fatigue.map((item, i) => (
            <div key={item.group}>
              <div className="mb-1 flex justify-between gap-3 text-slate-600">
                <span>{groupLabels[item.group] || item.group}</span>
                <span className="font-bold text-slate-900">{item.percent}%</span>
              </div>
              <ProgressBar
                value={item.percent}
                label={groupLabels[item.group] || item.group}
                color={barColors[Math.min(i, barColors.length - 1)]}
                className="bg-sky-100"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 rounded-xl border border-sky-200/80 bg-sky-50/60 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-700 text-white shadow-sm">
            <span aria-hidden="true" className="material-symbols-outlined text-xl">timer</span>
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900">Auto Rest Timer</div>
            <div className="text-[11px] text-slate-500">Countdown after each logged set</div>
          </div>
        </div>
        <ToggleSwitch checked={autoRest} onChange={onAutoRestChange} label="Auto rest timer" />
      </div>

      <div className="border-t border-sky-100 pt-3">
        <span className="mb-2.5 block text-[11px] font-bold uppercase tracking-wider text-slate-600">
          Preset Equipment Rack
        </span>
        <div className="flex flex-wrap gap-1.5">
          {sessionDefaults.equipment.map((item) => (
            <span
              key={item}
              className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-sm text-emerald-600">check</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}