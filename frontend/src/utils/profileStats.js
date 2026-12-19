import { daysAgoISO, todayISO } from "./date";

export const branches = [
  { value: "zamalek", label: "Zamalek" },
  { value: "new-cairo", label: "New Cairo" },
];

export const goals = ["Build muscle", "General fitness", "Lose fat", "Improve endurance"];

export function branchLabel(value) {
  return branches.find((b) => b.value === value)?.label || value;
}

// "Omar Hassan" -> "OH"
export function initialsOf(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function parseISO(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

// "2026-12-15" -> "Dec 15"
export function formatShortDate(iso) {
  return parseISO(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

// "2024-01-14" -> "Jan 14, 2024"
export function formatLongDate(iso) {
  return parseISO(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function filterByDays(metrics, days) {
  const from = daysAgoISO(days);
  return metrics.filter((m) => m.date >= from);
}

// 0 = still at the start weight, 100 = at the goal
export function goalProgress(first, latest, target) {
  const start = Math.abs(first - target);
  if (start === 0) return 100;
  return Math.max(0, Math.min(100, Math.round((1 - Math.abs(latest - target) / start) * 100)));
}

// Heaviest set of every exercise, top ones first.
export function personalRecords(logs, limit = 4) {
  const best = {};
  logs.forEach((log) => {
    log.sets.forEach((set) => {
      const current = best[set.name];
      if (!current || set.load > current.load || (set.load === current.load && set.reps > current.reps)) {
        best[set.name] = { exercise: set.name, type: set.muscleGroup, load: set.load, reps: set.reps };
      }
    });
  });
  return Object.values(best)
    .sort((a, b) => b.load - a.load)
    .slice(0, limit)
    .map((r) => ({ exercise: r.exercise, type: r.type, record: `${r.load} kg x ${r.reps}` }));
}

// Days in a row with a workout, ending today or yesterday.
export function streakDays(logs) {
  const dates = new Set(logs.map((log) => log.date));
  let offset = dates.has(daysAgoISO(0)) ? 0 : 1;
  let count = 0;
  while (dates.has(daysAgoISO(offset))) {
    count += 1;
    offset += 1;
  }
  return count;
}

export function consistencySummary(logs) {
  const recent = logs.filter((log) => log.date >= daysAgoISO(30));
  const volumeKg = recent.reduce(
    (sum, log) => sum + log.sets.reduce((inner, set) => inner + set.load * set.reps, 0),
    0
  );
  const avgMinutes = recent.length
    ? Math.round(recent.reduce((sum, log) => sum + log.durationMin, 0) / recent.length)
    : 0;
  const month = todayISO().slice(0, 7);
  const visits = logs.filter((log) => log.date.startsWith(month)).length;

  return [
    { label: "Total Volume", value: Math.round(volumeKg / 100) / 10, unit: "tons", note: `${recent.length} workouts in the last 30 days`, icon: "fitness_center" },
    { label: "Avg Session Time", value: avgMinutes, unit: "mins", note: "Average of the last 30 days", icon: "timer" },
    { label: "Visits This Month", value: visits, unit: "visits", note: "Target: 16 sessions minimum", icon: "door_front" },
  ];
}