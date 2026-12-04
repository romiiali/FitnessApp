// Curated programs (Exercises page cards) and the active routine (Dashboard + Exercise Detail).
export const programCategories = ["All Programs", "Strength", "Hypertrophy", "HIIT", "Mobility", "Powerlifting", "Studio Classes"];

export const programs = [
  { id: "upper-body-power", title: "Upper Body Power", category: "Strength", level: "Intermediate",
    coach: "Coach Karim Adel", duration: 45, kcal: 320, exerciseCount: 5, unit: "Movements",
    focus: "Chest / Delts / Triceps", image: "/images/prog-upper-body.jpg", cta: "Start Routine",
    description: "Compound pressing dynamics paired with mechanical tension accessories designed to peak athletic power output and shoulder stability." },
  { id: "leg-day-intensity", title: "Leg Day Intensity", category: "Hypertrophy", level: "Advanced",
    coach: "Fit 99 Pro Program", duration: 60, kcal: 480, exerciseCount: 6, unit: "Movements",
    focus: "Quads / Glutes / Hamstrings", image: "/images/prog-leg-day.jpg", cta: "View Workout Details",
    description: "High-volume posterior and quad hypertrophy loading protocols featuring cluster sets, tempo squats, and calf pump finishers." },
  { id: "spin-sweat-45", title: "Spin & Sweat 45", category: "Studio Classes", tags: ["HIIT"], level: "All Levels",
    coach: "Coach Nour", duration: 45, ridersBooked: 18, bikesLeft: 6, occupancy: 75,
    image: "/images/prog-spin.jpg", cta: "Reserve Bike Spot",
    description: "Heart-rate synchronized climb intervals, sprint surges, and rhythmic high-cadence endurance bursts under atmospheric studio lighting." },
  { id: "core-mobility-flow", title: "Core & Mobility Flow", category: "Mobility", level: "Beginner",
    coach: "Fit 99 Studio", duration: 30, badge: "Active Recovery", exerciseCount: 5, unit: "Movements",
    focus: "Hips / Spine / Core", image: "/images/prog-mobility.jpg", cta: "Start Flow",
    description: "Thoracic rotation, hip capsule opening drills, and deep pelvic stabilization designed to alleviate joint friction and reset posture." },
  { id: "tactical-hypertrophy", title: "Tactical Hypertrophy - Chest & Delts", category: "Hypertrophy", level: "Advanced",
    coach: "Fit 99 Lab", duration: 55, kcal: 520, exerciseCount: 5, unit: "Movements",
    focus: "Upper Pectorals / Delts", image: "/images/prog-chest-delts.jpg", cta: "Start Routine",
    description: "Engineered angles, constant cable tension curves, and lengthened-partial reps targeted at clavicular head growth and lateral delt caps." },
  { id: "olympic-foundation", title: "Olympic Weightlifting Foundation", category: "Powerlifting", level: "Intermediate",
    coach: "Coach Karim", duration: 75, kcal: 580, exerciseCount: 5, unit: "Complexes",
    focus: "Triple Extension / Power", image: "/images/prog-olympic.jpg", cta: "Start Routine",
    description: "Technical progressions for the snatch pull, clean contact points, and explosive triple extension coupled with heavy overhead squats." },
];

// Full routine shown on the Exercise Detail page (sequence references exercises.js ids).
export const activeRoutine = {
  id: "upper-body-power",
  title: "Upper Body Power Routine",
  subtitle: "Mesocycle II",
  coach: "Coach Karim Adel",
  week: "WEEK 4 OF 8",
  breadcrumb: ["Workouts", "Hypertrophy Mesocycle", "Upper Body"],
  duration: 55, kcal: 480, focus: "Hypertrophy / Power", intensity: "Advanced • RPE 8.5",
  totalRest: "12m 30s",
  lastPerformed: "3 days ago (Thursday)", previousVolume: "8,420 kg Total", trend: "+4.2%",
  adherence: 98,
  sequence: [
    { exerciseId: "barbell-bench-press", label: "PRIMARY COMPOUND", scheme: "4 Sets x 6-8", load: "102.5 kg", rest: 180,
      tempo: "3-0-1-0", warmup: "3 Ramp Sets", note: "Arch scapular retraction cue verified", current: true },
    { exerciseId: "incline-dumbbell-press", label: "INCLINE COMPOUND", scheme: "3 Sets x 8-10", load: "34 kg DBs", rest: 120,
      tempo: "3-1-1-0", note: "Maintain 45° elbow flare angle" },
    { exerciseId: "weighted-pull-up", label: "VERTICAL PULL", scheme: "4 Sets x 6", load: "+15 kg Belt", rest: 150,
      tempo: "2-1-1-1", note: "Chest touches bar at peak contraction" },
    { exerciseId: "seated-cable-row", label: "HORIZONTAL PULL", scheme: "3 Sets x 10-12", load: "75 kg", rest: 90,
      tempo: "2-0-1-1", note: "Emphasize 1-second rhomboid squeeze" },
    { exerciseId: "rope-face-pull", label: "POSTURAL FINISHER", scheme: "3 Sets x 15", load: "27.5 kg", rest: 60,
      tempo: "2-0-1-2", note: "Keep elbows high with external humeral rotation" },
  ],
};

// Short version shown on the Dashboard "Active Program" card.
export const dashboardRoutine = {
  title: "Upper Body Power — Mesocycle II", curatedBy: "Coach Karim", duration: 65,
  lastCompleted: "3 days ago (98% adherence)",
  items: [
    { name: "Barbell Bench Press (Paused)", detail: "Target RPE: 8.5 • 3 mins rest", scheme: "4 Sets × 6 Reps", load: "102.5 kg" },
    { name: "Incline Dumbbell Press (30°)", detail: "Slow eccentric 3-0-1 • 2 mins rest", scheme: "3 Sets × 10 Reps", load: "36 kg / hand" },
    { name: "Weighted Pronated Pull-ups", detail: "Full dead-hang lockout • 2.5 mins rest", scheme: "4 Sets × 8 Reps", load: "+18 kg Belt" },
  ],
};

// Routine Builder defaults.
export const builderDefaults = {
  title: "Hypertrophic Chest & Deltoids Protocol",
  categories: ["Hypertrophy", "Strength & Power", "Metabolic Conditioning", "Deload & Recovery"],
  restPresets: [60, 90, 120],
  defaultRest: 90,
  muscles: ["Pectoralis Major", "Anterior Deltoids", "Triceps Brachii"],
  startingExerciseIds: ["barbell-bench-press", "incline-dumbbell-press", "weighted-dips", "cable-lateral-raise", "rope-face-pull"],
  workSecondsPerSet: 45,
  equipmentRack: ["Olympic Barbell", "Dumbbells 10-40kg", "Dip Station", "Dual Pulley Cable"],
  rpeGrades: [
    { name: "Easy (4+ RIR)", sub: "Warmup / moderate speed", rpe: 6 },
    { name: "Moderate (3 RIR)", sub: "Bar speed crisp", rpe: 7 },
    { name: "Hard (1-2 RIR)", sub: "True hypertrophic load", rpe: 8 },
    { name: "Failure (0 RIR)", sub: "Zero reps remaining", rpe: 10 },
  ],
};

export const bookedSession = {
  title: "Today · 18:30 Spinning with Coach Nour", spot: "Spot #07",
  detail: "Studio A · 45 Min High Intensity · Starts in 2h 15m",
};
