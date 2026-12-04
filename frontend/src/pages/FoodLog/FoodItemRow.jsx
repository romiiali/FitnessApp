import { foodCategories } from "../../data/meals";
import { formatGrams, formatKcal } from "../../utils/format";

const TONES = {
  sky: "bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300",
  cyan: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/50 dark:text-cyan-300",
  violet: "bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300",
  emerald: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300",
  slate: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  rose: "bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300",
};

export default function FoodItemRow({ item, editing, onEdit, onRemove }) {
  const category = foodCategories[item.cat] || foodCategories.protein;
  const tone = TONES[category.tone] || TONES.sky;

  return (
    <li
      className={`flex flex-col justify-between gap-3 rounded-xl border p-3.5 transition-all sm:flex-row sm:items-center ${
        editing
          ? "border-brand bg-sky-100/70 dark:border-ice dark:bg-slate-800"
          : "border-sky-100 bg-sky-50/60 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:bg-slate-800"
      }`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span aria-hidden="true" className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${tone}`}>
          <span className="material-symbols-outlined text-xl">{category.icon}</span>
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-xs font-bold">{item.name}</span>
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${tone}`}>{category.label}</span>
          </div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
            {item.qty} {item.unit} portion • P: {formatGrams(item.p)} • C: {formatGrams(item.c)} • F: {formatGrams(item.f)}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 pl-12 sm:justify-end sm:pl-0">
        <span className="text-xs font-extrabold">{formatKcal(item.kcal)}</span>
        <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
          <button
            type="button"
            onClick={onEdit}
            aria-label={`Edit ${item.name}`}
            className="rounded-lg p-2 transition-colors hover:text-brand dark:hover:text-ice"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-base">edit</span>
          </button>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${item.name}`}
            className="rounded-lg p-2 transition-colors hover:text-rose-700 dark:hover:text-rose-400"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-base">delete</span>
          </button>
        </div>
      </div>
    </li>
  );
}
