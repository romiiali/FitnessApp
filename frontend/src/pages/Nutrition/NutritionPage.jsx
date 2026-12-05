import { useState } from "react";
import { Link } from "react-router-dom";
import PageContainer from "../../components/layout/PageContainer";
import SegmentedControl from "../../components/ui/SegmentedControl";
import EmptyState from "../../components/ui/EmptyState";
import MacroCard from "./MacroCard";
import EnergyCard from "./EnergyCard";
import MealCard from "./MealCard";
import HydrationTracker from "./HydrationTracker";
import ComplianceChart from "./ComplianceChart";
import { nutritionTargets, todaysMeals, mealFilters, nutritionCoachNote } from "../../data/meals";

const filters = {
  All: () => true,
  Logged: (m) => m.status === "logged",
  Upcoming: (m) => m.status !== "logged",
};

export default function NutritionPage() {
  const [filter, setFilter] = useState("All");
  const visible = todaysMeals.filter(filters[filter]);
  const { protein, carbs, fats } = nutritionTargets;

  return (
    <PageContainer className="space-y-6">
      <div className="flex flex-col justify-between gap-4 pb-2 md:flex-row md:items-center">
        <div className="flex items-start gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-sky-500 to-cyan-400 text-white shadow-md shadow-sky-500/20">
            <span aria-hidden="true" className="material-symbols-outlined text-[26px]">nutrition</span>
          </div>
          <div>
            <h1 className="font-headline text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Nutrition &amp; Meal Planner
            </h1>
            <p className="mt-0.5 text-sm font-medium text-slate-500">
              Metabolic telemetry, adaptive macronutrient splits, and AI-synced meal protocols.
            </p>
          </div>
        </div>
        <Link
          to="/food-log"
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:from-sky-600 hover:to-cyan-600"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[19px]">add</span>
          Log Food or Meal
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <EnergyCard />
        <MacroCard label="Protein Target" consumed={protein.consumed} target={protein.target} color={protein.color} />
        <MacroCard label="Carbohydrates" consumed={carbs.consumed} target={carbs.target} color={carbs.color} percentColor="text-cyan-700" />
        <MacroCard label="Healthy Fats" consumed={fats.consumed} target={fats.target} color={fats.color} percentColor="text-violet-700" />
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-7">
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-sky-100 bg-white/70 p-3 sm:flex-row sm:items-center sm:px-4">
            <div className="flex items-center gap-2">
              <h2 className="font-headline text-lg font-bold text-slate-900">Today's Meal Protocol</h2>
              <span className="rounded-full border border-sky-200 bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-700">
                {todaysMeals.length} planned
              </span>
            </div>
            <div className="w-full sm:w-64">
              <SegmentedControl options={mealFilters} value={filter} onChange={setFilter} label="Filter meals" />
            </div>
          </div>

          {visible.length === 0 ? (
            <EmptyState icon="restaurant" message="No meals match this filter." />
          ) : (
            visible.map((meal) => <MealCard key={meal.id} meal={meal} />)
          )}

          <Link
            to="/food-log"
            className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-sky-300 bg-white/60 px-4 py-3.5 text-xs font-bold text-sky-700 transition-all hover:border-sky-500 hover:bg-white"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[20px]">add_circle</span>
            Open Food Log &amp; Ingredient Breakdown
          </Link>
        </section>

        <section className="space-y-4 lg:col-span-5">
          <HydrationTracker />
          <ComplianceChart />
          <div className="space-y-2 rounded-2xl border border-sky-200/80 bg-gradient-to-tr from-sky-50 to-cyan-50 p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="material-symbols-outlined text-lg text-sky-700">psychology</span>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800">{nutritionCoachNote.title}</h2>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">“{nutritionCoachNote.text}”</p>
          </div>
        </section>
      </div>
    </PageContainer>
  );
}