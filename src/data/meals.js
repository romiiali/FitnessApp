// Nutrition + Food Log data.
export const nutritionTargets = {
  calories: { consumed: 1450, target: 2200 },
  protein: { consumed: 146, target: 180, color: "bg-sky-500" },
  carbs: { consumed: 154, target: 220, color: "bg-cyan-500" },
  fats: { consumed: 44, target: 65, color: "bg-violet-500" },
};

export const hydration = { consumedL: 2.4, targetL: 3.0, lastLoggedMl: 250 };

export const mealFilters = ["All", "Logged", "Upcoming"];

// status: "logged" | "now" | "planned"
export const todaysMeals = [
  { id: 1, window: "Breakfast", time: "8:15 AM", name: "Oatmeal, Eggs & Banana", kcal: 520, p: 42, c: 64, f: 14, status: "logged" },
  { id: 2, window: "Lunch", time: "1:00 PM", name: "Grilled Chicken Breast, Basmati Rice & Avocado Salad", kcal: 680, p: 58, c: 72, f: 16, status: "logged" },
  { id: 3, window: "Pre-Workout Snack", time: "5:30 PM", name: "Greek Yogurt, Honey, Blueberries & Whey", kcal: 250, p: 18, c: 32, f: 4, status: "now" },
  { id: 4, window: "Dinner", time: "8:30 PM", name: "Atlantic Salmon, Roasted Sweet Potatoes & Asparagus", kcal: 750, p: 48, c: 60, f: 28, status: "planned" },
];

// Bar chart: % of calorie target hit each day.
export const calorieCompliance = [
  { day: "M", percent: 88 }, { day: "T", percent: 98 }, { day: "W", percent: 82 },
  { day: "T", percent: 104 }, { day: "F", percent: 95 }, { day: "S", percent: 97, today: true },
  { day: "S", percent: 0 },
];
export const complianceAverage = 96;

export const nutritionCoachNote = {
  coach: "Coach Nour", title: "Coach Nour's Metabolic Insight",
  text: "Omar, your carbohydrate timing before tonight's 18:30 spin session is spot-on. The extra 32g from the Greek yogurt snack will provide fast muscle glycogen without insulin spike.",
};

// Food Log form options.
export const mealWindows = ["Breakfast", "Lunch", "Pre-Workout", "Dinner", "Evening Snack"];
export const logDates = ["Today", "Yesterday", "2 days ago"];
export const portionUnits = [
  { value: "g", label: "grams (g)" }, { value: "oz", label: "ounces (oz)" }, { value: "cup", label: "cups" },
  { value: "scoop", label: "scoops" }, { value: "pc", label: "pieces / slices" }, { value: "tbsp", label: "tablespoons" },
];
export const foodCategories = {
  protein: { label: "Lean Protein", icon: "egg_alt", tone: "sky" },
  carbs: { label: "Complex Carbs", icon: "grain", tone: "cyan" },
  fats: { label: "Healthy Fats", icon: "eco", tone: "violet" },
  veg: { label: "Greens", icon: "nutrition", tone: "emerald" },
  dairy: { label: "Dairy", icon: "water_drop", tone: "slate" },
  fruit: { label: "Fruit", icon: "nutrition", tone: "rose" },
};

// Starting ingredients for the Food Log page.
export const sampleMealItems = [
  { name: "Chicken Breast (Skinless)", cat: "protein", qty: 180, unit: "g", kcal: 297, p: 56, c: 0, f: 6 },
  { name: "Basmati Rice (Steamed)", cat: "carbs", qty: 150, unit: "g", kcal: 195, p: 4, c: 42, f: 0.5 },
  { name: "Fresh Avocado Slices", cat: "fats", qty: 40, unit: "g", kcal: 64, p: 1, c: 3, f: 6 },
];

export const foodLogCoachNote = {
  coach: "Coach Karim", initials: "CK", role: "Assigned Dietitian",
  text: "Hitting 60g+ protein for this post-workout meal matches your Hypertrophy Block II target perfectly.",
};
