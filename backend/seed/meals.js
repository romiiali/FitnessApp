// Omar's meals for the last few days, so Nutrition and its 7-day chart have data.
// Each item keeps the Food Log shape; totals are the sum of the items.

const breakfast = [
  { name: "Rolled Oats", cat: "carbs", qty: 80, unit: "g", kcal: 300, p: 10, c: 54, f: 5 },
  { name: "Whole Eggs", cat: "protein", qty: 2, unit: "pc", kcal: 144, p: 12, c: 1, f: 10 },
  { name: "Banana", cat: "fruit", qty: 1, unit: "pc", kcal: 105, p: 1, c: 27, f: 0 },
];

const lunch = [
  { name: "Chicken Breast (Skinless)", cat: "protein", qty: 180, unit: "g", kcal: 297, p: 56, c: 0, f: 6 },
  { name: "Basmati Rice (Steamed)", cat: "carbs", qty: 150, unit: "g", kcal: 195, p: 4, c: 42, f: 0.5 },
  { name: "Fresh Avocado Slices", cat: "fats", qty: 40, unit: "g", kcal: 64, p: 1, c: 3, f: 6 },
];

const snack = [
  { name: "Greek Yogurt", cat: "dairy", qty: 170, unit: "g", kcal: 100, p: 17, c: 6, f: 0.7 },
  { name: "Whey Protein", cat: "protein", qty: 1, unit: "scoop", kcal: 120, p: 24, c: 3, f: 1.5 },
  { name: "Blueberries", cat: "fruit", qty: 50, unit: "g", kcal: 29, p: 0.4, c: 7, f: 0.2 },
];

const dinner = [
  { name: "Atlantic Salmon", cat: "protein", qty: 170, unit: "g", kcal: 354, p: 37, c: 0, f: 22 },
  { name: "Roasted Sweet Potato", cat: "carbs", qty: 200, unit: "g", kcal: 180, p: 4, c: 41, f: 0.2 },
  { name: "Asparagus", cat: "veg", qty: 100, unit: "g", kcal: 20, p: 2, c: 4, f: 0.1 },
];

function total(items) {
  const sum = items.reduce(
    (acc, item) => ({ kcal: acc.kcal + item.kcal, p: acc.p + item.p, c: acc.c + item.c, f: acc.f + item.f }),
    { kcal: 0, p: 0, c: 0, f: 0 }
  );
  const round = (value) => Math.round(value * 10) / 10;
  return { kcal: round(sum.kcal), p: round(sum.p), c: round(sum.c), f: round(sum.f) };
}

function meal(userId, date, window, time, status, items) {
  return { userId, date, window, time, status, items, totals: total(items) };
}

module.exports = (daysAgo) => {
  const meals = [];
  // Six past days: four logged meals each.
  for (let day = 6; day >= 1; day -= 1) {
    meals.push(meal(1, daysAgo(day), "Breakfast", "08:15", "logged", breakfast));
    meals.push(meal(1, daysAgo(day), "Lunch", "13:00", "logged", lunch));
    if (day % 2 === 0) meals.push(meal(1, daysAgo(day), "Pre-Workout", "17:30", "logged", snack));
    meals.push(meal(1, daysAgo(day), "Dinner", "20:30", "logged", dinner));
  }
  // Today: two eaten, one planned.
  meals.push(meal(1, daysAgo(0), "Breakfast", "08:15", "logged", breakfast));
  meals.push(meal(1, daysAgo(0), "Lunch", "13:00", "logged", lunch));
  meals.push(meal(1, daysAgo(0), "Dinner", "20:30", "planned", dinner));

  return meals.map((item, index) => ({ id: index + 1, ...item }));
};
