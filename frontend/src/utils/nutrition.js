import { daysAgoISO } from "./date";

const round = (value) => Math.round(value * 10) / 10;

// "08:15" -> "8:15 AM"
export function formatTime(time) {
  const [hours, minutes] = String(time).split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

// API meal { window, time, status, items, totals } -> shape MealCard expects
export function toCardMeal(meal) {
  return {
    id: meal.id,
    window: meal.window,
    time: formatTime(meal.time),
    name: meal.items.map((item) => item.name).join(", "),
    kcal: Math.round(meal.totals.kcal),
    p: Math.round(meal.totals.p),
    c: Math.round(meal.totals.c),
    f: Math.round(meal.totals.f),
    status: meal.status,
  };
}

// Only meals that were really eaten count.
export function sumLogged(meals) {
  return meals
    .filter((meal) => meal.status === "logged")
    .reduce(
      (sum, meal) => ({
        kcal: round(sum.kcal + meal.totals.kcal),
        p: round(sum.p + meal.totals.p),
        c: round(sum.c + meal.totals.c),
        f: round(sum.f + meal.totals.f),
      }),
      { kcal: 0, p: 0, c: 0, f: 0 }
    );
}

// Last 7 days (oldest first): % of the calorie target eaten each day.
export function weekCompliance(meals, targetKcal) {
  const dates = [6, 5, 4, 3, 2, 1, 0].map(daysAgoISO);
  return dates.map((date, index) => {
    const eaten = sumLogged(meals.filter((meal) => meal.date === date)).kcal;
    const [year, month, day] = date.split("-").map(Number);
    return {
      day: new Date(year, month - 1, day).toLocaleDateString("en-US", { weekday: "narrow" }),
      percent: targetKcal > 0 ? Math.round((eaten / targetKcal) * 100) : 0,
      today: index === dates.length - 1,
    };
  });
}

export function averagePercent(days) {
  const counted = days.filter((d) => d.percent > 0);
  if (counted.length === 0) return 0;
  return Math.round(counted.reduce((sum, d) => sum + d.percent, 0) / counted.length);
}