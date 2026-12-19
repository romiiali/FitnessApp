import { Link } from "react-router-dom";
import EmptyState from "../../components/ui/EmptyState";

// records: [{ exercise, type, record }] built from the user's workout logs
export default function PRList({ records }) {
  return (
    <div className="space-y-4 rounded-2xl border border-sky-200/70 bg-white/85 p-6 shadow-sm backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/85">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-amber-500">military_tech</span>
          <h3 className="font-headline text-base font-bold text-slate-900 dark:text-white">Personal Record Benchmarks</h3>
        </div>
        <Link to="/routine-builder" className="text-xs font-bold text-sky-700 hover:underline dark:text-ice">
          Open Builder
        </Link>
      </div>

      {records.length === 0 ? (
        <EmptyState icon="military_tech" message="Finish a workout to set your first record." />
      ) : (
        <ul className="space-y-2.5 text-xs">
          {records.map((pr) => (
            <li
              key={pr.exercise}
              className="flex items-center justify-between rounded-xl border border-sky-100 bg-white/90 p-3 dark:border-slate-700 dark:bg-slate-800/70"
            >
              <div>
                <span className="block font-bold text-slate-900 dark:text-white">{pr.exercise}</span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">{pr.type}</span>
              </div>
              <span className="font-headline text-sm font-bold text-sky-700 dark:text-ice">{pr.record}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}