// Dashboard + Profile chart and summary data (Recharts-ready arrays).
export const summaryCards = [
  { key: "workouts", label: "Monthly Target", value: 14, max: 16, unit: "", caption: "Workouts Finished",
    icon: "calendar_month", tone: "sky", trend: "up", trendText: "On track to hit 18 this month", ring: 88 },
  { key: "weight", label: "Body Mass", value: 82.4, unit: "kg", caption: "Target: 81.0 kg",
    icon: "monitor_weight", tone: "cyan", trend: "down", trendText: "-3.1 kg this mesocycle" },
  { key: "tonnage", label: "Volume Tonnage", value: 9.4, unit: "tons", caption: "Lifted this week",
    icon: "line_weight", tone: "indigo", trend: "up", trendText: "+1.2t over last week" },
  { key: "calories", label: "Active Energy", value: 1284, unit: "kcal", caption: "Daily Goal: 1,400 kcal",
    icon: "local_fire_department", tone: "rose", trend: "neutral", trendText: "116 kcal to close daily ring" },
];

// Required by the PDF: totals for the summary row.
export const totals = { workoutsCompleted: 14, streakDays: 12, caloriesBurned: 8640 };

// Bar chart: weekly tonnage / duration / calories per day.
export const weeklyActivity = [
  { day: "Mon", tonnage: 1.8, minutes: 55, calories: 420, focus: "upper" },
  { day: "Tue", tonnage: 2.4, minutes: 62, calories: 510, focus: "lower" },
  { day: "Wed", tonnage: 0,   minutes: 0,  calories: 0,   focus: "rest" },
  { day: "Thu", tonnage: 2.1, minutes: 58, calories: 470, focus: "upper" },
  { day: "Fri", tonnage: 3.1, minutes: 70, calories: 600, focus: "lower" },
  { day: "Sat", tonnage: 1.4, minutes: 40, calories: 320, focus: "upper", today: true },
  { day: "Sun", tonnage: 0,   minutes: 0,  calories: 0,   focus: "planned" },
];

// Pie / doughnut chart: exercise distribution by muscle group (sets this month).
export const muscleDistribution = [
  { name: "Chest", value: 28, color: "#0284c7" },
  { name: "Back", value: 24, color: "#06b6d4" },
  { name: "Legs", value: 22, color: "#8b5cf6" },
  { name: "Shoulders", value: 14, color: "#38bdf8" },
  { name: "Arms", value: 8, color: "#6366f1" },
  { name: "Cardio", value: 4, color: "#10b981" },
];

// Profile line chart: weight & body-fat trend (last 90 days).
export const weightTarget = 78.0;
export const weightTrend = [
  { date: "Aug 01", weight: 85.5, bodyFat: 20.4 },
  { date: "Aug 20", weight: 85.0, bodyFat: 20.1 },
  { date: "Sep 10", weight: 84.4, bodyFat: 19.6 },
  { date: "Sep 30", weight: 83.8, bodyFat: 19.2 },
  { date: "Oct 15", weight: 83.0, bodyFat: 18.9 },
  { date: "Oct 31", weight: 82.4, bodyFat: 18.6 },
];
