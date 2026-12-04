export default function LocationCard({ branch, className = "" }) {
  return (
    <article className={`glass-card space-y-3 rounded-2xl p-6 ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-headline text-lg font-bold">{branch.name}</h3>
        <span
          className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold ${
            branch.isOpen
              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300"
              : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
          }`}
        >
          {branch.isOpen ? "OPEN NOW" : "CLOSED"}
        </span>
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-300">
        {branch.address} · {branch.description}
      </p>
      <p className="flex items-center gap-1 pt-2 text-xs font-semibold text-brand dark:text-ice">
        <span aria-hidden="true" className="material-symbols-outlined text-sm">schedule</span>
        <span>{branch.hours}</span>
      </p>
    </article>
  );
}
