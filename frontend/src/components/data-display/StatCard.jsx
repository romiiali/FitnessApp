import ProgressBar from "../ui/ProgressBar";

const badgeTones = {
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
  sky: "bg-sky-50 text-sky-700 border-sky-200",
  amber: "bg-amber-50 text-amber-700 border-amber-200",
  rose: "bg-rose-50 text-rose-700 border-rose-200",
  slate: "bg-slate-50 text-slate-700 border-slate-200",
};

export default function StatCard({
  label,
  value,
  unit,
  badge,
  badgeTone = "sky",
  note,
  progress,
  progressColor = "bg-gradient-to-r from-sky-400 to-sky-600",
  highlight = false,
  className = "",
}) {
  return (
    <div
      className={`flex flex-col justify-between rounded-2xl border border-sky-200/70 bg-white/85 p-5 dark:border-slate-700 dark:bg-slate-900/85 shadow-sm backdrop-blur-xl ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">{label}</span>
        {badge && (
          <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${badgeTones[badgeTone]}`}>
            {badge}
          </span>
        )}
      </div>

      <div className="my-3">
        <div className="flex items-baseline gap-1">
          <span
            className={`font-headline text-3xl font-extrabold ${highlight ? "text-sky-700 dark:text-ice" : "text-slate-900 dark:text-white"}`}
          >
            {value}
          </span>
          {unit && <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">{unit}</span>}
        </div>
        {note && <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{note}</p>}
      </div>

      {progress !== undefined && (
        <ProgressBar value={progress} label={`${label} progress`} color={progressColor} className="bg-sky-100 dark:bg-slate-700" />
      )}
    </div>
  );
}