// Omar's finished workouts (one record per session).
// Shape: { userId, date, routineTitle, durationMin, calories, sets: [{ exerciseId, name, muscleGroup, reps, load }] }
// routineTitle, not routineId: json-server would cascade-delete the log with its routine.
// sets holds completed sets only.

const bench = (reps, load) => ({ exerciseId: "barbell-bench-press", name: "Barbell Bench Press", muscleGroup: "Chest", reps, load });
const incline = (reps, load) => ({ exerciseId: "incline-dumbbell-press", name: "Incline Dumbbell Press (30°)", muscleGroup: "Chest", reps, load });
const squat = (reps, load) => ({ exerciseId: "back-squat", name: "Back Squat", muscleGroup: "Legs", reps, load });
const row = (reps, load) => ({ exerciseId: "seated-cable-row", name: "Seated Cable Row (Neutral Grip)", muscleGroup: "Back", reps, load });

module.exports = (daysAgo) => [
  {
    id: 1, userId: 1, date: daysAgo(9), routineTitle: "Upper Body Power", durationMin: 52, calories: 430,
    sets: [bench(8, 97.5), bench(8, 97.5), bench(7, 97.5), incline(10, 32), incline(9, 32)],
  },
  {
    id: 2, userId: 1, date: daysAgo(6), routineTitle: "Leg Day", durationMin: 48, calories: 410,
    sets: [squat(6, 120), squat(6, 120), squat(5, 120), row(12, 60)],
  },
  {
    id: 3, userId: 1, date: daysAgo(3), routineTitle: "Upper Body Power", durationMin: 55, calories: 460,
    sets: [bench(8, 100), bench(7, 100), bench(7, 100), incline(10, 34), incline(9, 34), row(12, 62.5)],
  },
  {
    id: 4, userId: 1, date: daysAgo(2), routineTitle: "Leg Day", durationMin: 50, calories: 420,
    sets: [squat(6, 122.5), squat(6, 122.5), squat(5, 122.5)],
  },
  {
    id: 5, userId: 1, date: daysAgo(1), routineTitle: "Upper Body Power", durationMin: 54, calories: 450,
    sets: [bench(8, 102.5), bench(7, 102.5), bench(6, 102.5), incline(10, 34), row(12, 62.5), row(11, 62.5)],
  },
];
