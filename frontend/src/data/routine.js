// Starting data for the Routine Builder page.

export const routineDefaults = {
  title: "Hypertrophic Chest & Deltoids Protocol",
  category: "Hypertrophy",
  coach: "Coach Karim Adel (Lead Strength)",
  defaultRest: 90,
  muscles: ["Pectoralis Major", "Anterior Deltoids", "Triceps Brachii"],
};

export const categoryOptions = [
  "Hypertrophy",
  "Strength & Power",
  "Metabolic Conditioning",
  "Deload & Recovery",
];

export const coachOptions = [
  "Coach Karim Adel (Lead Strength)",
  "Coach Elena Rostova (Biomechanics)",
  "Coach Marcus Vance (Velocity & Power)",
  "Self-Directed Protocol",
];

export const restPresets = [60, 90, 120];

// group = which muscle group the movement counts toward in Session Analytics
export const initialRows = [
  { id: 1, name: "Paused Barbell Bench Press", muscle: "Pectorals / Triceps", cue: "2-sec pause at chest", group: "chest", sets: 4, reps: "6 - 8", load: 102.5, rpe: 8.5, rest: 120 },
  { id: 2, name: "Incline Dumbbell Press (30°)", muscle: "Clavicular Head", cue: "Full stretch ROM", group: "chest", sets: 3, reps: "8 - 10", load: 38, rpe: 8, rest: 90 },
  { id: 3, name: "Weighted Dips", muscle: "Lower Pectorals / Triceps", cue: "Slight forward torso lean", group: "triceps", sets: 3, reps: "8 - 12", load: 20, rpe: 9, rest: 90 },
  { id: 4, name: "Cable Lateral Raise", muscle: "Lateral Deltoids", cue: "Behind back cuff setup", group: "delts", sets: 4, reps: "12 - 15", load: 12.5, rpe: 8.5, rest: 60 },
  { id: 5, name: "Rope Face Pulls", muscle: "Rear Deltoids / Rotators", cue: "External rotation at peak", group: "delts", sets: 3, reps: "15 - 20", load: 35, rpe: 7.5, rest: 60 },
];

// "Insert from Exercise Bank" dropdown (first 5 match the rows above)
export const exerciseBank = [
  ...initialRows.map(({ id, ...rest }) => rest),
  { name: "Weighted Pull-Up", muscle: "Lats / Biceps", cue: "Full dead hang", group: "back", sets: 3, reps: "6 - 8", load: 15, rpe: 8.5, rest: 120 },
  { name: "Seated Cable Row", muscle: "Mid Back", cue: "Pause at contraction", group: "back", sets: 3, reps: "10 - 12", load: 60, rpe: 8, rest: 90 },
  { name: "Barbell Curl", muscle: "Biceps Brachii", cue: "No hip swing", group: "biceps", sets: 3, reps: "8 - 12", load: 35, rpe: 8, rest: 60 },
  { name: "Back Squat", muscle: "Quads / Glutes", cue: "Hit full depth", group: "legs", sets: 4, reps: "5 - 7", load: 120, rpe: 8.5, rest: 150 },
];

export const groupLabels = {
  chest: "Pectoralis Major (Clavicular & Sternal)",
  shoulders: "Anterior, Lateral & Rear Deltoids",
  delts: "Anterior, Lateral & Rear Deltoids",
  arms: "Biceps & Triceps",
  triceps: "Triceps Brachii (Medial & Long)",
  back: "Lats & Mid Back",
  biceps: "Biceps Brachii",
  legs: "Quads & Glutes",
};

// Grades for the RPE buttons in the Set Logger
export const rpeGrades = [
  { label: "Easy (4+ RIR)", hint: "Warmup / moderate speed", tone: "normal" },
  { label: "Moderate (3 RIR)", hint: "Bar speed crisp", tone: "normal" },
  { label: "Hard (1-2 RIR)", hint: "True hypertrophic load", tone: "normal" },
  { label: "Failure (0 RIR)", hint: "Zero reps remaining", tone: "danger" },
];

export const sessionDefaults = {
  tonnageChange: "+8.4% vs previous split",
  equipment: ["Olympic Barbell", "Dumbbells 10-40kg", "Dip Station", "Dual Pulley Cable"],
};