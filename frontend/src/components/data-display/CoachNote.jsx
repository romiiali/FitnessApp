export default function CoachNote({ initials, name, role, text, className = "" }) {
  return (
    <div
      className={`flex items-start gap-3.5 rounded-2xl border border-sky-200/70 bg-white/85 p-5 shadow-sm backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/85 ${className}`}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-sky-600 to-sky-400 text-xs font-bold text-white shadow-sm">
        {initials}
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-900 dark:text-white">{name}</span>
          {role && (
            <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-semibold text-sky-700 dark:bg-sky-900/40 dark:text-sky-200">
              {role}
            </span>
          )}
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">“{text}”</p>
      </div>
    </div>
  );
}