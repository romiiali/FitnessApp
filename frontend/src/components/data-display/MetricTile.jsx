export default function MetricTile({ label, value, unit, note, icon, highlight = false, className = "" }) {
  return (
    <div className={`rounded-xl border border-sky-200/70 bg-white/70 p-4 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{label}</span>
        {icon && (
          <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-sky-700">
            {icon}
          </span>
        )}
      </div>
      <div
        className={`mt-1.5 font-headline text-2xl font-extrabold ${
          highlight ? "text-sky-700" : "text-slate-900"
        }`}
      >
        {value} {unit && <span className="text-xs font-semibold text-slate-400">{unit}</span>}
      </div>
      {note && <p className="mt-0.5 text-xs text-slate-500">{note}</p>}
    </div>
  );
}