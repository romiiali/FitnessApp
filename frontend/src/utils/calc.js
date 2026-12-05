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