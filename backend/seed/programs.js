// Curated programs. "upper-body-power" carries the full routine sequence.
// Moved from frontend/src/data so the app reads it from the mock API.
module.exports = () => [
  {
    "id": "upper-body-power",
    "title": "Upper Body Power",
    "category": "Strength",
    "level": "Intermediate",
    "coach": "Coach Karim Adel",
    "duration": 45,
    "kcal": 320,
    "exerciseCount": 5,
    "unit": "Movements",
    "focus": "Chest / Delts / Triceps",
    "image": "/images/prog-upper-body.jpg",
    "cta": "Start Routine",
    "description": "Compound pressing dynamics paired with mechanical tension accessories designed to peak athletic power output and shoulder stability.",
    "subtitle": "Mesocycle II",
    "week": "WEEK 4 OF 8",
    "intensity": "Advanced • RPE 8.5",
    "totalRest": "12m 30s",
    "lastPerformed": "3 days ago (Thursday)",
    "previousVolume": "8,420 kg Total",
    "trend": "+4.2%",
    "adherence": 98,
    "sequence": [
      {
        "exerciseId": "barbell-bench-press",
        "label": "PRIMARY COMPOUND",
        "scheme": "4 Sets x 6-8",
        "load": "102.5 kg",
        "rest": 180,
        "tempo": "3-0-1-0",
        "warmup": "3 Ramp Sets",
        "note": "Arch scapular retraction cue verified",
        "current": true,
        "name": "Barbell Bench Press"
      },
      {
        "exerciseId": "incline-dumbbell-press",
        "label": "INCLINE COMPOUND",
        "scheme": "3 Sets x 8-10",
        "load": "34 kg DBs",
        "rest": 120,
        "tempo": "3-1-1-0",
        "note": "Maintain 45° elbow flare angle",
        "name": "Incline Dumbbell Press (30°)"
      },
      {
        "exerciseId": "weighted-pull-up",
        "label": "VERTICAL PULL",
        "scheme": "4 Sets x 6",
        "load": "+15 kg Belt",
        "rest": 150,
        "tempo": "2-1-1-1",
        "note": "Chest touches bar at peak contraction",
        "name": "Weighted Pull-Up"
      },
      {
        "exerciseId": "seated-cable-row",
        "label": "HORIZONTAL PULL",
        "scheme": "3 Sets x 10-12",
        "load": "75 kg",
        "rest": 90,
        "tempo": "2-0-1-1",
        "note": "Emphasize 1-second rhomboid squeeze",
        "name": "Seated Cable Row (Neutral Grip)"
      },
      {
        "exerciseId": "rope-face-pull",
        "label": "POSTURAL FINISHER",
        "scheme": "3 Sets x 15",
        "load": "27.5 kg",
        "rest": 60,
        "tempo": "2-0-1-2",
        "note": "Keep elbows high with external humeral rotation",
        "name": "Rope Cable Face Pull"
      }
    ],
    "routineTitle": "Upper Body Power Routine"
  },
  {
    "id": "leg-day-intensity",
    "title": "Leg Day Intensity",
    "category": "Hypertrophy",
    "level": "Advanced",
    "coach": "Fit 99 Pro Program",
    "duration": 60,
    "kcal": 480,
    "exerciseCount": 6,
    "unit": "Movements",
    "focus": "Quads / Glutes / Hamstrings",
    "image": "/images/prog-leg-day.jpg",
    "cta": "View Workout Details",
    "description": "High-volume posterior and quad hypertrophy loading protocols featuring cluster sets, tempo squats, and calf pump finishers."
  },
  {
    "id": "spin-sweat-45",
    "title": "Spin & Sweat 45",
    "category": "Studio Classes",
    "tags": [
      "HIIT"
    ],
    "level": "All Levels",
    "coach": "Coach Nour",
    "duration": 45,
    "ridersBooked": 18,
    "bikesLeft": 6,
    "occupancy": 75,
    "image": "/images/prog-spin.jpg",
    "cta": "Reserve Bike Spot",
    "description": "Heart-rate synchronized climb intervals, sprint surges, and rhythmic high-cadence endurance bursts under atmospheric studio lighting."
  },
  {
    "id": "core-mobility-flow",
    "title": "Core & Mobility Flow",
    "category": "Mobility",
    "level": "Beginner",
    "coach": "Fit 99 Studio",
    "duration": 30,
    "badge": "Active Recovery",
    "exerciseCount": 5,
    "unit": "Movements",
    "focus": "Hips / Spine / Core",
    "image": "/images/prog-mobility.jpg",
    "cta": "Start Flow",
    "description": "Thoracic rotation, hip capsule opening drills, and deep pelvic stabilization designed to alleviate joint friction and reset posture."
  },
  {
    "id": "tactical-hypertrophy",
    "title": "Tactical Hypertrophy - Chest & Delts",
    "category": "Hypertrophy",
    "level": "Advanced",
    "coach": "Fit 99 Lab",
    "duration": 55,
    "kcal": 520,
    "exerciseCount": 5,
    "unit": "Movements",
    "focus": "Upper Pectorals / Delts",
    "image": "/images/prog-chest-delts.jpg",
    "cta": "Start Routine",
    "description": "Engineered angles, constant cable tension curves, and lengthened-partial reps targeted at clavicular head growth and lateral delt caps."
  },
  {
    "id": "olympic-foundation",
    "title": "Olympic Weightlifting Foundation",
    "category": "Powerlifting",
    "level": "Intermediate",
    "coach": "Coach Karim",
    "duration": 75,
    "kcal": 580,
    "exerciseCount": 5,
    "unit": "Complexes",
    "focus": "Triple Extension / Power",
    "image": "/images/prog-olympic.jpg",
    "cta": "Start Routine",
    "description": "Technical progressions for the snatch pull, clean contact points, and explosive triple extension coupled with heavy overhead squats."
  }
];
