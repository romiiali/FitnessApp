import { Link } from "react-router-dom";

export default function FoodLogHeader({ editing = false }) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div>
        <nav aria-label="Breadcrumb" className="mb-1">
          <ol className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
            <li>
              <Link to="/nutrition" className="underline-offset-2 transition-colors hover:text-brand hover:underline dark:hover:text-ice">
                Nutrition
              </Link>
            </li>
            <li aria-hidden="true" className="material-symbols-outlined text-[14px]">chevron_right</li>
            <li>Daily Protocol</li>
            <li aria-hidden="true" className="material-symbols-outlined text-[14px]">chevron_right</li>
            <li aria-current="page" className="font-semibold text-slate-800 dark:text-slate-100">{editing ? "Edit Meal" : "Log Food & Meal"}</li>
          </ol>
        </nav>
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-brand shadow-sm dark:bg-slate-800 dark:text-ice">
            <span aria-hidden="true" className="material-symbols-outlined text-2xl">restaurant</span>
          </span>
          <div>
            <h1 id="food-log-title" className="font-headline text-2xl font-extrabold tracking-tight sm:text-3xl">
              {editing ? "Edit Meal Entry" : "Log Food & Nutrition Entry"}
            </h1>
            <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300 sm:text-sm">
              {editing
                ? "Change the items, time or date of this meal, then save your changes."
                : "Record meal components and portion sizes, and see live calorie and macronutrient totals."}
            </p>
          </div>
        </div>
      </div>
      <Link
        to="/nutrition"
        className="self-start rounded-xl border border-sky-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-600 shadow-sm transition-colors hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 md:self-auto"
      >
        Back to Nutrition
      </Link>
    </div>
  );
}
