// Omar's starting routines for the Routine Builder.
// Rows follow the shared shape: rowId, exerciseId, name, muscleGroup, sets, reps (number), load, rpe, rest.
// exerciseId stays null until the exercises seed is merged.

module.exports = () => [
  {
    id: 1,
    userId: 1,
    title: "Hypertrophic Chest & Deltoids Protocol",
    category: "Hypertrophy",
    coach: "Coach Karim Adel (Lead Strength)",
    defaultRest: 90,
    muscles: ["Pectoralis Major", "Anterior Deltoids", "Triceps Brachii"],
    rows: [
      { rowId: 1, exerciseId: null, name: "Paused Barbell Bench Press", muscleGroup: "Chest", sets: 4, reps: 7, load: 102.5, rpe: 8.5, rest: 120 },
      { rowId: 2, exerciseId: null, name: "Incline Dumbbell Press (30°)", muscleGroup: "Chest", sets: 3, reps: 9, load: 38, rpe: 8, rest: 90 },
      { rowId: 3, exerciseId: null, name: "Weighted Dips", muscleGroup: "Triceps", sets: 3, reps: 10, load: 20, rpe: 9, rest: 90 },
      { rowId: 4, exerciseId: null, name: "Cable Lateral Raise", muscleGroup: "Shoulders", sets: 4, reps: 14, load: 12.5, rpe: 8.5, rest: 60 },
      { rowId: 5, exerciseId: null, name: "Rope Face Pulls", muscleGroup: "Shoulders", sets: 3, reps: 18, load: 35, rpe: 7.5, rest: 60 },
    ],
  },
];
