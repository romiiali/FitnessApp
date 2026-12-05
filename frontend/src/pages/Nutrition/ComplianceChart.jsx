import { calorieCompliance, complianceAverage } from "../../data/meals";

export default function ComplianceChart() {
  return (
    <div className="space-y-3 rounded-2xl border border-sky-200/60 bg-white/85 p-5 shadow-sm backdrop-blur-md">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Telemetry</span>
          <h3 className="font-headline text-base font-bold text-slate-900">Weekly Calorie Compliance</h3>
        </div>
        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-700">
          {complianceAverage}% Average
        </span>
      </div>

      {/* Temporary CSS bars. Replace with WeeklyBarChart (Recharts) when available. */}
      <div className="relative pt-2">
        <div className="relative flex h-32 items-end gap-3 border-b border-sky-100 px-2">
          <div
            className="pointer-events-none absolute left-0 right-0 border-t border-dashed border-sky-300"
            style={{ bottom: "100%", transform: "translateY(0)" }}
            aria-hidden="true"
          />
          {calorieCompliance.map((d, i) => (
            <div key={i} className="flex flex-1 flex-col items-center justify-end gap-1">
              <div
                title={`${d.percent}%`}
                className={`w-full max-w-[22px] rounded-t ${d.today ? "bg-sky-700" : d.percent === 0 ? "bg-sky-200" : "bg-sky-400"}`}
                style={{ height: `${Math.max(8, Math.min(d.percent, 100)) * 0.9}%` }}
              />
            </div>
          ))}
        </div>
        <div className="flex gap-3 px-2 pt-1">
          {calorieCompliance.map((d, i) => (
            <span
              key={i}
              className={`flex-1 text-center text-[10px] font-semibold ${d.today ? "font-extrabold text-sky-700" : "text-slate-500"}`}
            >
              {d.day}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}