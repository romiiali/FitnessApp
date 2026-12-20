import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import useFetch from "../../hooks/useFetch";
import { deleteMeal, listMealsByDate, listMealsInRange, updateMeal } from "../../services/mealService";
import { addHydration, deleteHydration, listHydrationByDate } from "../../services/hydrationService";
import { todayISO, daysAgoISO } from "../../utils/date";
import { isTempId, optimistic, tempId } from "../../utils/optimistic";
import { averagePercent, sumLogged, toCardMeal, weekCompliance } from "../../utils/nutrition";
import PageContainer from "../../components/layout/PageContainer";
import SegmentedControl from "../../components/ui/SegmentedControl";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import Skeleton from "../../components/ui/Skeleton";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import MacroCard from "./MacroCard";
import EnergyCard from "./EnergyCard";
import MealCard from "./MealCard";
import HydrationTracker from "./HydrationTracker";
import ComplianceChart from "./ComplianceChart";
import { mealFilters, nutritionCoachNote } from "../../data/meals";

const filters = {
  All: () => true,
  Logged: (m) => m.status === "logged",
  Upcoming: (m) => m.status !== "logged",
};

export default function NutritionPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [mealToDelete, setMealToDelete] = useState(null);
  const today = todayISO();
  const targets = user.targets;

  const meals = useFetch((signal) => listMealsByDate(user.id, today, { signal }), [user.id, today]);
  const water = useFetch((signal) => listHydrationByDate(user.id, today, { signal }), [user.id, today]);
  const week = useFetch(
    (signal) => listMealsInRange(user.id, daysAgoISO(6), today, { signal }),
    [user.id, today]
  );

  const failed = (err) => showToast(`Not saved: ${err.message}`, "error");

  // Optimistic: the water bar moves at once. A temporary entry is shown until the
  // server answers, then swapped for the saved one (or removed again if saving failed).
  const addWater = (amountMl) => {
    const entries = water.data || [];
    const temp = { id: tempId(), userId: user.id, date: today, amountMl };
    optimistic({
      previous: entries,
      next: [...entries, temp],
      setData: water.setData,
      request: () => addHydration({ userId: user.id, date: today, amountMl }),
      onSuccess: (saved) => water.setData((current) => (current || []).map((e) => (e.id === temp.id ? saved : e))),
      onError: failed,
    });
  };

  const undoWater = () => {
    const entries = water.data || [];
    const last = entries[entries.length - 1];
    if (!last || isTempId(last.id)) return; // still saving: nothing to delete on the server yet
    optimistic({
      previous: entries,
      next: entries.slice(0, -1),
      setData: water.setData,
      request: () => deleteHydration(last.id),
      onSuccess: () => showToast("Last entry removed", "success"),
      onError: failed,
    });
  };

  // planned -> logged, so it counts in the cards and the chart.
  // Optimistic: the card turns "Logged" at once and goes back if saving fails.
  const confirmMeal = (meal) => {
    const previous = meals.data;
    optimistic({
      previous,
      next: previous.map((m) => (m.id === meal.id ? { ...m, status: "logged" } : m)),
      setData: meals.setData,
      request: () => updateMeal(meal.id, { status: "logged" }),
      onSuccess: () => {
        showToast("Meal confirmed", "success");
        week.refetch();
      },
      onError: failed,
    });
  };

  // Optimistic delete: the card disappears at once and comes back if the server fails.
  const removeMeal = () => {
    const meal = mealToDelete;
    const previous = meals.data;
    setMealToDelete(null);
    optimistic({
      previous,
      next: previous.filter((m) => m.id !== meal.id),
      setData: meals.setData,
      request: () => deleteMeal(meal.id),
      onSuccess: () => {
        showToast("Meal deleted", "success");
        week.refetch();
      },
      onError: failed,
    });
  };

  if (meals.loading && !meals.data) {
    return (
      <PageContainer className="space-y-4">
        <Skeleton shape="title" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Skeleton shape="card" />
          <Skeleton shape="card" />
          <Skeleton shape="card" />
          <Skeleton shape="card" />
        </div>
      </PageContainer>
    );
  }

  if (meals.error) {
    return (
      <PageContainer>
        <ErrorState message={meals.error.message} onRetry={meals.refetch} />
      </PageContainer>
    );
  }

  const todaysMeals = meals.data.map(toCardMeal);
  const visible = todaysMeals.filter(filters[filter]);
  const eaten = sumLogged(meals.data);

  const waterEntries = water.data || [];
  const waterMl = waterEntries.reduce((sum, entry) => sum + entry.amountMl, 0);
  const lastWaterMl = waterEntries.length ? waterEntries[waterEntries.length - 1].amountMl : 0;

  const days = week.data ? weekCompliance(week.data, targets.kcal) : [];

  return (
    <PageContainer className="space-y-6">
      <div className="flex flex-col justify-between gap-4 pb-2 md:flex-row md:items-center">
        <div className="flex items-start gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-sky-500 to-cyan-400 text-white shadow-md shadow-sky-500/20">
            <span aria-hidden="true" className="material-symbols-outlined text-[26px]">nutrition</span>
          </div>
          <div>
            <h1 className="font-headline text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Nutrition &amp; Meal Planner
            </h1>
            <p className="mt-0.5 text-sm font-medium text-slate-500 dark:text-slate-400">
              Metabolic telemetry, adaptive macronutrient splits, and AI-synced meal protocols.
            </p>
          </div>
        </div>
        <Link
          to="/food-log"
          className="flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:from-sky-600 hover:to-cyan-600"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[19px]">add</span>
          Log Food or Meal
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <EnergyCard consumed={eaten.kcal} target={targets.kcal} />
        <MacroCard label="Protein Target" consumed={Math.round(eaten.p)} target={targets.protein} color="bg-sky-500" />
        <MacroCard label="Carbohydrates" consumed={Math.round(eaten.c)} target={targets.carbs} color="bg-cyan-500" percentColor="text-cyan-700" />
        <MacroCard label="Healthy Fats" consumed={Math.round(eaten.f)} target={targets.fats} color="bg-violet-500" percentColor="text-violet-700" />
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-7">
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-sky-100 bg-white/70 p-3 dark:border-slate-700 dark:bg-slate-900/70 sm:flex-row sm:items-center sm:px-4">
            <div className="flex items-center gap-2">
              <h2 className="font-headline text-lg font-bold text-slate-900 dark:text-white">Today's Meal Protocol</h2>
              <span className="rounded-full border border-sky-200 bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-700 dark:border-sky-800 dark:bg-sky-900/40 dark:text-sky-200">
                {todaysMeals.length} meals
              </span>
            </div>
            <div className="w-full sm:w-64">
              <SegmentedControl options={mealFilters} value={filter} onChange={setFilter} label="Filter meals" />
            </div>
          </div>

          {todaysMeals.length === 0 ? (
            <EmptyState
              icon="restaurant"
              message="No meals logged today yet."
              actionLabel="Log your first meal"
              onAction={() => navigate("/food-log")}
            />
          ) : visible.length === 0 ? (
            <EmptyState icon="restaurant" message="No meals match this filter." />
          ) : (
            visible.map((meal) => (
              <MealCard
                key={meal.id}
                meal={meal}
                onConfirm={confirmMeal}
                onDelete={setMealToDelete}
              />
            ))
          )}

          <Link
            to="/food-log"
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-sky-300 bg-white/60 px-4 py-3.5 text-xs font-bold text-sky-700 transition-all hover:border-sky-500 hover:bg-white dark:border-sky-800 dark:bg-slate-900/60 dark:text-ice dark:hover:bg-slate-900"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[20px]">add_circle</span>
            Open Food Log &amp; Ingredient Breakdown
          </Link>
        </section>

        <section className="space-y-4 lg:col-span-5">
          {water.error ? (
            <ErrorState message={water.error.message} onRetry={water.refetch} />
          ) : water.loading && !water.data ? (
            <Skeleton shape="card" />
          ) : (
            <HydrationTracker
              consumedMl={waterMl}
              targetMl={targets.waterMl}
              lastMl={lastWaterMl}
              busy={waterEntries.some((e) => isTempId(e.id))}
              onAdd={addWater}
              onUndo={undoWater}
            />
          )}

          {week.error ? (
            <ErrorState message={week.error.message} onRetry={week.refetch} />
          ) : week.loading && !week.data ? (
            <Skeleton shape="card" />
          ) : (
            <ComplianceChart days={days} average={averagePercent(days)} />
          )}

          <div className="space-y-2 rounded-2xl border border-sky-200/80 bg-gradient-to-tr from-sky-50 to-cyan-50 p-5 shadow-sm dark:border-slate-700 dark:from-slate-900 dark:to-slate-800">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="material-symbols-outlined text-lg text-sky-700 dark:text-ice">psychology</span>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">{nutritionCoachNote.title}</h2>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">“{nutritionCoachNote.text}”</p>
          </div>
        </section>
      </div>

      <ConfirmDialog
        open={Boolean(mealToDelete)}
        title="Delete meal?"
        message={`${mealToDelete?.window || "This meal"} at ${mealToDelete?.time || ""} will be deleted for good.`}
        onConfirm={removeMeal}
        onCancel={() => setMealToDelete(null)}
      />
    </PageContainer>
  );
}