// "6 - 8" -> 7, "12" -> 12, bad text -> 0
export function repsAverage(reps) {
  const nums = String(reps).match(/\d+(\.\d+)?/g);
  if (!nums) return 0;
  const values = nums.map(Number);
  return values.reduce((a, b) => a + b, 0) / values.length;
}

// Total kg lifted: sets x load x average reps, for all rows
export function totalTonnage(rows) {
  return rows.reduce(
    (sum, r) => sum + Number(r.sets) * Number(r.load) * repsAverage(r.reps),
    0
  );
}

export function totalSets(rows) {
  return rows.reduce((sum, r) => sum + Number(r.sets), 0);
}

// Total rest in seconds
export function totalRestSeconds(rows) {
  return rows.reduce((sum, r) => sum + Number(r.sets) * Number(r.rest), 0);
}

const SECONDS_PER_SET = 45; // assumed time to perform one set

// Planned session length in minutes
export function plannedMinutes(rows) {
  const seconds = totalRestSeconds(rows) + totalSets(rows) * SECONDS_PER_SET;
  return Math.round(seconds / 60);
}

// kg per minute
export function workloadDensity(rows) {
  const minutes = plannedMinutes(rows);
  return minutes === 0 ? 0 : totalTonnage(rows) / minutes;
}

// Tailwind classes for the RPE badge colour
export function rpeClasses(rpe) {
  if (rpe >= 9) return "bg-rose-100 text-rose-800 border-rose-200";
  if (rpe >= 8) return "bg-amber-100 text-amber-800 border-amber-200";
  return "bg-emerald-100 text-emerald-800 border-emerald-200";
}

// Share of planned sets per muscle group, biggest first.
// Returns [{ group: "chest", percent: 41 }, ...]
export function fatigueDistribution(rows) {
  const total = totalSets(rows);
  if (total === 0) return [];
  const setsByGroup = {};
  rows.forEach((r) => {
    setsByGroup[r.group] = (setsByGroup[r.group] || 0) + Number(r.sets);
  });
  return Object.entries(setsByGroup)
    .map(([group, sets]) => ({ group, percent: Math.round((sets / total) * 100) }))
    .sort((a, b) => b.percent - a.percent);
}

// Text for the "AI Biomechanical Validation" line
export function loadBalance(rows) {
  const dist = fatigueDistribution(rows);
  if (dist.length === 0) return "No movements yet";
  return dist[0].percent > 50 ? "Heavy on one muscle group" : "Balanced Load";
}

// 146, 180 -> 81
export function percentOf(consumed, target) {
  return target === 0 ? 0 : Math.round((consumed / target) * 100);
}

// Estimated calories burned: 6 (MET) x body weight in kg x hours.
export function estimateCalories(durationMin, weightKg) {
  return Math.round(6 * Number(weightKg) * (Number(durationMin) / 60));
}