import { Link } from "react-router-dom";

const macroChip = {
  p: "text-sky-700 bg-sky-50 border border-sky-100",
  c: "text-cyan-700 bg-cyan-50 border border-cyan-100",
  f: "text-violet-700 bg-violet-50 border border-violet-100",
};
const plainChip = "text-slate-600 bg-slate-100";

export default function MealCard({ meal }) {
  const { status } = meal;
  const logged = status === "logged";
  const now = status === "now";
  const planned = status === "planned";

  const cardStyle = now
    ? "border-2 border-sky-400 bg-white/95 shadow-md hover:shadow-lg"
    : planned
    ? "border border-slate-200/80 bg-white/70 shadow-sm hover:shadow-md"
    : "border border-sky-200/60 bg-white/85 shadow-sm hover:shadow-md";

  const iconStyle = logged
    ? "bg-emerald-100 text-emerald-600"
    : now
    ? "bg-gradient-to-tr from-sky-500 to-cyan-400 text-white shadow-sm"
    : "bg-slate-100 text-slate-400";
  const icon = logged ? "check" : now ? "bolt" : "schedule";

  const chip = (letter, value, key) => (
    <span
      className={`rounded-md px-2 py-0.5 text-xs font-semibold ${planned ? plainChip : macroChip[key]}`}
    >
      {letter} {value}g
    </span>
  );

  return (
    <article className={`rounded-2xl p-5 backdrop-blur-md transition-all ${cardStyle}`}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-3">
          <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-bold ${iconStyle}`}>
            <span aria-hidden="true" className="material-symbols-outlined text-[18px]">{icon}</span>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className={`font-headline text-base font-bold ${planned ? "text-slate-800" : "text-slate-900"}`}>
                {meal.window}
              </h3>
              {now ? (
                <span className="rounded-full bg-sky-700 px-2 py-0.5 text-[10px] font-extrabold uppercase text-white">
                  NOW • {meal.time}
                </span>
              ) : (
                <span className="text-xs font-semibold text-slate-400">
                  {planned ? `Planned • ${meal.time}` : meal.time}
                </span>
              )}
            </div>
            <p className={`mt-1 text-sm ${now ? "font-semibold text-slate-800" : planned ? "font-medium text-slate-600" : "font-medium text-slate-700"}`}>
              {meal.name}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-800">
                {meal.kcal} kcal
              </span>
              {chip("P", meal.p, "p")}
              {chip("C", meal.c, "c")}
              {chip("F", meal.f, "f")}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
          {logged && (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/70 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800">
              <span aria-hidden="true" className="material-symbols-outlined text-[14px]">done_all</span>
              Logged
            </span>
          )}
          {now && (
            <>
              <span className="inline-flex items-center gap-1 rounded-full border border-sky-300 bg-sky-100/90 px-2.5 py-1 text-xs font-bold text-sky-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-sky-500" />
                Ready
              </span>
              <Link
                to="/food-log"
                className="flex items-center gap-1 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 px-4 py-1.5 text-xs font-bold text-white shadow-sm transition-all hover:from-sky-600 hover:to-cyan-600"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[15px]">check_circle</span>
                Confirm
              </Link>
            </>
          )}
          {planned && (
            <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
              Planned
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
