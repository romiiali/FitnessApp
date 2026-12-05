import { Link } from "react-router-dom";
import { personalRecords } from "../../data/user";

export default function PRList() {
  return (
    <div className="space-y-4 rounded-2xl border border-sky-200/70 bg-white/85 p-6 shadow-sm backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-amber-500">military_tech</span>
          <h3 className="font-headline text-base font-bold text-slate-900">Personal Record Benchmarks</h3>
        </div>
        <Link to="/exercises" className="text-xs font-bold text-sky-700 hover:underline">
          View Routine
        </Link>
      </div>

      <ul className="space-y-2.5 text-xs">
        {personalRecords.map((pr) => (
          <li
            key={pr.exercise}
            className="flex items-center justify-between rounded-xl border border-sky-100 bg-white/90 p-3"
          >
            <div>
              <span className="block font-bold text-slate-900">{pr.exercise}</span>
              <span className="text-[11px] text-slate-400">{pr.type}</span>
            </div>
            <span className="font-headline text-sm font-bold text-sky-700">{pr.record}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}