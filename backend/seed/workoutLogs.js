// A few finished workouts for Omar so the history list and the dashboard have data.
// There is no routineId on purpose: deleting a routine would delete these logs.

function log(id, date, title, durationMin, sets) {
  // calories = 6 (MET) x body weight (78 kg) x hours
  const calories = Math.round(6 * 78 * (durationMin / 60));
  return { id, userId: 1, date, title, durationMin, calories, sets };
}

const chestSets = [
  { exerciseId: null, name: "Paused Barbell Bench Press", muscleGroup: "Chest", load: 100, reps: 7, rpe: 8 },
  { exerciseId: null, name: "Paused Barbell Bench Press", muscleGroup: "Chest", load: 100, reps: 7, rpe: 8.5 },
  { exerciseId: null, name: "Incline Dumbbell Press (30°)", muscleGroup: "Chest", load: 36, reps: 9, rpe: 8 },
  { exerciseId: null, name: "Weighted Dips", muscleGroup: "Triceps", load: 20, reps: 10, rpe: 9 },
];

const shoulderSets = [
  { exerciseId: null, name: "Cable Lateral Raise", muscleGroup: "Shoulders", load: 12.5, reps: 14, rpe: 8 },
  { exerciseId: null, name: "Cable Lateral Raise", muscleGroup: "Shoulders", load: 12.5, reps: 13, rpe: 8.5 },
  { exerciseId: null, name: "Rope Face Pulls", muscleGroup: "Shoulders", load: 35, reps: 18, rpe: 7.5 },
];

module.exports = (daysAgo) => [
  log(1, daysAgo(5), "Hypertrophic Chest & Deltoids Protocol", 62, chestSets),
  log(2, daysAgo(3), "Hypertrophic Chest & Deltoids Protocol", 48, shoulderSets),
  log(3, daysAgo(1), "Hypertrophic Chest & Deltoids Protocol", 58, chestSets),
];