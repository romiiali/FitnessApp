import { Link } from "react-router-dom";

const macroChip = {
  p: "text-sky-700 bg-sky-50 border border-sky-100 dark:text-sky-200 dark:bg-sky-900/40 dark:border-sky-800",
  c: "text-cyan-700 bg-cyan-50 border border-cyan-100 dark:text-cyan-200 dark:bg-cyan-900/40 dark:border-cyan-800",
  f: "text-violet-700 bg-violet-50 border border-violet-100 dark:text-violet-200 dark:bg-violet-900/40 dark:border-violet-800",
};
const plainChip = "text-slate-600 bg-slate-100 dark:text-slate-300 dark:bg-slate-800";

// onConfirm: planned -> logged (PATCH). onDelete: opens the ConfirmDialog in the page.
export default function MealCard({ meal, busy = false, onConfirm, onDelete }) {
  const { status } = meal;
  const logged = status === "logged";
  const now = status === "now";
  const planned = status === "planned";

  const cardStyle = now
    ? "border-2 border-sky-400 bg-white/95 shadow-md hover:shadow-lg dark:bg-slate-900/90"
    : planned
    ? "border border-slate-200/80 bg-white/70 shadow-sm hover:shadow-md dark:border-slate-700 dark:bg-slate-900/60"
    : "border border-sky-200/60 bg-white/85 shadow-sm hover:shadow-md dark:border-slate-700 dark:bg-slate-900/85";

  const iconStyle = logged
    ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300"
    : now
    ? "bg-gradient-to-tr from-sky-500 to-cyan-400 text-white shadow-sm"
    : "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-400";
  const icon = logged ? "check" : now ? "bolt" : "schedule";

  const chip = (letter, value, key) => (
    <span
      className={`rounded-md px-2 py-0.5 text-xs font-semibold ${planned ? plainChip : macroChip[key]}`}
    >
      {letter} {value}g
    </span>
  );

  const smallButton =
    "flex min-h-[44px] items-center gap-1 rounded-xl px-3 text-xs font-bold transition disabled:opacity-50";

  return (
    <article className={`rounded-2xl p-5 backdrop-blur-md transition-all ${cardStyle}`}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-3">
          <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-bold ${iconStyle}`}>
            <span aria-hidden="true" className="material-symbols-outlined text-[18px]">{icon}</span>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-headline text-base font-bold text-slate-900 dark:text-white">
                {meal.window}
              </h3>
              {now ? (
                <span className="rounded-full bg-sky-700 px-2 py-0.5 text-[10px] font-extrabold uppercase text-white">
                  NOW • {meal.time}
                </span>
              ) : (
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {planned ? `Planned • ${meal.time}` : meal.time}
                </span>
              )}
            </div>
            <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">{meal.name}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                {meal.kcal} kcal
              </span>
              {chip("P", meal.p, "p")}
              {chip("C", meal.c, "c")}
              {chip("F", meal.f, "f")}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end">
          {logged && (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/70 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200">
              <span aria-hidden="true" className="material-symbols-outlined text-[14px]">done_all</span>
              Logged
            </span>
          )}
          {!logged && (
            <button
              type="button"
              disabled={busy}
              onClick={() => onConfirm(meal)}
              className={`${smallButton} bg-gradient-to-r from-sky-500 to-cyan-500 text-white shadow-sm hover:from-sky-600 hover:to-cyan-600`}
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[15px]">check_circle</span>
              Confirm
            </button>
          )}
          <div className="flex items-center gap-2">
            <Link
              to={`/food-log/${meal.id}/edit`}
              aria-label={`Edit ${meal.window}`}
              className={`${smallButton} border border-sky-200 text-sky-700 hover:bg-sky-50 dark:border-slate-600 dark:text-ice dark:hover:bg-slate-800`}
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[15px]">edit</span>
              Edit
            </Link>
            <button
              type="button"
              disabled={busy}
              onClick={() => onDelete(meal)}
              aria-label={`Delete ${meal.window}`}
              className={`${smallButton} border border-red-200 text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950`}
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[15px]">delete</span>
              Delete
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}