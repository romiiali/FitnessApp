// Pure functions that turn workoutLogs into dashboard numbers.
// No React and no fetch here, so they are easy to test.
// A log is { date "YYYY-MM-DD", durationMin, calories, sets: [{ exerciseId, muscleGroup, reps, load }] }.
import { daysAgoISO, todayISO } from "./date";

const LOWER_BODY = ["Legs"];
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// kg lifted in one log (reps × load over every completed set)
export function logTonnage(log) {
  return (log.sets || []).reduce((sum, s) => sum + Number(s.reps) * Number(s.load), 0);
}

export function totals(logs) {
  return logs.reduce(
    (acc, log) => ({
      workouts: acc.workouts + 1,
      minutes: acc.minutes + (Number(log.durationMin) || 0),
      calories: acc.calories + (Number(log.calories) || 0),
      tonnage: acc.tonnage + logTonnage(log),
    }),
    { workouts: 0, minutes: 0, calories: 0, tonnage: 0 }
  );
}

// Logs on or after a date, e.g. this month: sinceDate(logs, "2026-12-01")
export function sinceDate(logs, fromISO) {
  return logs.filter((log) => log.date >= fromISO);
}

// Days in a row with a workout, ending today. A streak still counts
// if the last workout was yesterday (today is not over yet).
export function streakDays(logs, today = todayISO()) {
  const days = new Set(logs.map((log) => log.date));
  let offset = days.has(today) ? 0 : 1;
  let streak = 0;
  while (days.has(daysAgoISO(offset))) {
    streak += 1;
    offset += 1;
  }
  return streak;
}

// The last 7 days (oldest first) for the weekly bar chart.
// focus is "upper", "lower" or "rest", from the muscle group with most sets.
export function weeklyActivity(logs) {
  return Array.from({ length: 7 }, (_, i) => {
    const date = daysAgoISO(6 - i);
    const dayLogs = logs.filter((log) => log.date === date);
    const sum = totals(dayLogs);
    const [year, month, day] = date.split("-").map(Number);
    return {
      day: DAY_NAMES[new Date(year, month - 1, day).getDay()],
      date,
      tonnage: Math.round(sum.tonnage / 100) / 10, // tonnes, 1 decimal
      minutes: sum.minutes,
      calories: sum.calories,
      focus: dayFocus(dayLogs),
      today: i === 6,
    };
  });
}

function dayFocus(dayLogs) {
  const counts = setsPerMuscleGroup(dayLogs);
  if (counts.length === 0) return "rest";
  return LOWER_BODY.includes(counts[0].name) ? "lower" : "upper";
}

// [{ name, value }] sorted by most sets first, for the muscle pie chart.
export function setsPerMuscleGroup(logs) {
  const counts = {};
  logs.forEach((log) =>
    (log.sets || []).forEach((s) => {
      const group = s.muscleGroup || "Other";
      counts[group] = (counts[group] || 0) + 1;
    })
  );
  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

// History of one exercise for the detail page.
export function exerciseHistory(logs, exerciseId) {
  const matching = logs
    .map((log) => ({ date: log.date, sets: (log.sets || []).filter((s) => s.exerciseId === exerciseId) }))
    .filter((log) => log.sets.length > 0)
    .sort((a, b) => (a.date < b.date ? -1 : 1));

  const last = matching[matching.length - 1];
  const best = matching
    .flatMap((log) => log.sets)
    .reduce((top, s) => (!top || s.load > top.load || (s.load === top.load && s.reps > top.reps) ? s : top), null);

  return {
    sessions: matching.length,
    lastDate: last?.date || null,
    lastLoad: last ? Math.max(...last.sets.map((s) => Number(s.load))) : null,
    best,
  };
}
