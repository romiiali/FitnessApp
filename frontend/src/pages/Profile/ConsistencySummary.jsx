import MetricTile from "../../components/data-display/MetricTile";

// items: [{ label, value, unit, note, icon }] built from the user's workout logs
export default function ConsistencySummary({ items }) {
  return (
    <div className="space-y-4 rounded-2xl border border-sky-200/70 bg-white/85 p-6 shadow-sm backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/85">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="material-symbols-outlined text-[22px] text-sky-700 dark:text-ice">calendar_month</span>
          <h3 className="font-headline text-lg font-bold text-slate-900 dark:text-white">Training Consistency &amp; Activity Log</h3>
        </div>
        <span className="rounded-full border border-sky-200 bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:border-sky-800 dark:bg-sky-900/40 dark:text-sky-200">
          Last 30 days
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {items.map((item, i) => (
          <MetricTile
            key={item.label}
            label={item.label}
            value={item.value}
            unit={item.unit}
            note={item.note}
            icon={item.icon}
            highlight={i === items.length - 1}
          />
        ))}
      </div>
    </div>
  );
}