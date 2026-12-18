import { formatGrams, formatNumber } from "../../utils/format";
import { macroSplit, percentOf } from "./mealMath";

const MACRO_ROWS = [
  { key: "p", label: "Protein", dot: "bg-sky-500", bar: "bg-sky-500", text: "text-sky-700 dark:text-sky-300" },
  { key: "c", label: "Carbohydrates", dot: "bg-cyan-500", bar: "bg-cyan-500", text: "text-cyan-700 dark:text-cyan-300" },
  { key: "f", label: "Healthy Fats", dot: "bg-violet-400", bar: "bg-violet-400", text: "text-violet-700 dark:text-violet-300" },
];

export default function MealTotalsPanel({ totals, priorKcal, targetKcal, coachNote, saving = false, saveLabel = "Save Food Entry", onSave, onDelete }) {
  const split = macroSplit(totals);
  const mealPct = percentOf(totals.kcal, targetKcal);
  const priorPct = Math.min(100, percentOf(priorKcal, targetKcal));
  const filledPct = percentOf(priorKcal + totals.kcal, targetKcal);
  const remaining = targetKcal - priorKcal - totals.kcal;
  const overBudget = remaining < 0;

  return (
    <aside aria-label="Meal totals" className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
      <section aria-labelledby="calorie-total-title" className="glass-card space-y-4 rounded-2xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 id="calorie-total-title" className="font-headline text-base font-bold">Meal Caloric Total</h2>
          <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-brand dark:bg-slate-800 dark:text-ice">
            <span aria-hidden="true" className="material-symbols-outlined text-[12px]">trending_up</span>
            {mealPct}% of Budget
          </span>
        </div>

        <div className="space-y-1 rounded-xl border border-sky-100 bg-sky-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/60">
          <p className="flex items-baseline gap-2" aria-live="polite">
            <span className="font-headline text-4xl font-black tracking-tight text-brand dark:text-ice sm:text-5xl">
              {formatNumber(totals.kcal, 0)}
            </span>
            <span className="text-lg font-bold text-slate-600 dark:text-slate-400">kcal</span>
          </p>
          <p className="text-[11px] text-slate-600 dark:text-slate-400">
            {overBudget ? "Over budget by " : "Remaining today: "}
            <strong className={overBudget ? "text-rose-700 dark:text-rose-400" : "text-slate-800 dark:text-slate-100"}>
              {formatNumber(Math.abs(remaining), 0)} kcal
            </strong>{" "}
            of {formatNumber(targetKcal, 0)} kcal budget
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-600 dark:text-slate-400">Daily Energy Budget</span>
            <span className={`font-bold ${overBudget ? "text-rose-700 dark:text-rose-400" : "text-brand dark:text-ice"}`}>{filledPct}% Filled</span>
          </div>
          <div
            role="img"
            aria-label={`Daily budget: ${priorPct}% from earlier meals, ${mealPct}% from this meal`}
            className="flex h-2.5 w-full overflow-hidden rounded-full bg-sky-100 dark:bg-slate-700"
          >
            <div className="h-full bg-sky-300 dark:bg-sky-700" style={{ width: `${priorPct}%` }} />
            <div className={`h-full ${overBudget ? "bg-rose-500" : "bg-sky-600"}`} style={{ width: `${Math.min(mealPct, 100 - priorPct)}%` }} />
          </div>
          <div className="flex justify-between text-[10px] font-medium text-slate-600 dark:text-slate-400">
            <span>Consumed: {formatNumber(priorKcal + totals.kcal, 0)} kcal</span>
            <span>Target: {formatNumber(targetKcal, 0)} kcal</span>
          </div>
        </div>
      </section>

      <section aria-labelledby="macro-balance-title" className="glass-card space-y-4 rounded-2xl p-5 sm:p-6">
        <h2 id="macro-balance-title" className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
          <span>Macronutrient Balance</span>
          <span className="text-[10px] font-normal normal-case text-slate-600 dark:text-slate-400">Per Meal</span>
        </h2>

        <div className="space-y-4 text-xs">
          {MACRO_ROWS.map((row) => (
            <div key={row.key}>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-semibold">
                  <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${row.dot}`} />
                  {row.label}
                </span>
                <span className={`font-bold ${row.text}`}>
                  {formatGrams(totals[row.key])}{" "}
                  <span className="text-[10px] font-normal text-slate-600 dark:text-slate-400">({split[row.key]}%)</span>
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={`${row.label} share of meal calories`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={split[row.key]}
                className="h-2 w-full overflow-hidden rounded-full bg-sky-100 dark:bg-slate-700"
              >
                <div className={`h-full rounded-full transition-all ${row.bar}`} style={{ width: `${split[row.key]}%` }} />
              </div>
            </div>
          ))}
        </div>

        <figure className="flex items-start gap-3 rounded-xl border border-sky-100 bg-sky-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/60">
          <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-500/15 text-xs font-bold text-brand dark:text-ice">
            {coachNote.initials}
          </span>
          <div>
            <figcaption className="flex flex-wrap items-center gap-x-1.5">
              <span className="text-xs font-bold">{coachNote.coach}</span>
              <span className="text-[9px] font-bold uppercase text-brand dark:text-ice">{coachNote.role}</span>
            </figcaption>
            <blockquote className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-300">“{coachNote.text}”</blockquote>
          </div>
        </figure>
      </section>

      <div className="space-y-2">
        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-brand-strong disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-base">check_circle</span>
          <span>{saving ? "Saving…" : `${saveLabel} (${formatNumber(totals.kcal, 0)} kcal)`}</span>
        </button>
        {onDelete && (
          <button
            type="button"
            onClick={onDelete}
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-300 px-6 py-3 text-xs font-bold uppercase tracking-wider text-rose-700 transition hover:bg-rose-50 disabled:opacity-60 dark:border-rose-800 dark:text-rose-300 dark:hover:bg-rose-950"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-base">delete</span>
            <span>Delete Meal</span>
          </button>
        )}
        <p className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-400">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-sky-500" />
          Saved to your Fit 99 account
        </p>
      </div>
    </aside>
  );
}
