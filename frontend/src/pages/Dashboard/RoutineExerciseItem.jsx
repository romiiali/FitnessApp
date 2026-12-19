import { Link } from "react-router-dom";

export default function RoutineExerciseItem({ item, index, to }) {
  return (
    <li>
      <Link
        to={to}
        className="flex flex-col justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:bg-sky-50/70 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:bg-slate-800 sm:flex-row sm:items-center"
      >
        <div className="flex items-center gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sm font-bold text-sky-700 dark:bg-slate-700 dark:text-ice">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="font-headline text-sm font-bold text-slate-900 dark:text-white">{item.name}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">{item.detail}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100">{item.scheme}</span>
          <span className="rounded-lg border border-sky-200 bg-sky-100/70 px-3 py-1.5 text-sky-700 dark:border-slate-600 dark:bg-slate-900 dark:text-ice">{item.load}</span>
        </div>
      </Link>
    </li>
  );
}
