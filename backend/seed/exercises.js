// Club exercise library (createdBy: "club" = read-only).
// Moved from frontend/src/data so the app reads it from the mock API.
module.exports = () => [
  {
    "id": "barbell-bench-press",
    "name": "Barbell Bench Press",
    "muscleGroup": "Chest",
    "group": "pec",
    "target": "Pectoralis Major",
    "secondary": "Anterior Deltoids, Triceps",
    "equipment": "Barbell",
    "equipmentDetail": "Olympic Barbell & Rack",
    "difficulty": "Intermediate",
    "image": "/images/ex-bench-press.jpg",
    "videoUrl": "https://www.youtube-nocookie.com/embed/rT7DgCr-3pg",
    "cue": "2-sec pause at chest",
    "tempo": "3-0-1-0",
    "defaults": {
      "sets": 4,
      "reps": "6 - 8",
      "load": 102.5,
      "rpe": 8.5,
      "rest": 120
    },
    "steps": [
      "Lie on the bench with eyes under the bar and feet flat on the floor.",
      "Retract and depress the shoulder blades, grip slightly wider than shoulders.",
      "Lower the bar under control to mid-chest, elbows at about 45°.",
      "Pause briefly, then press up and slightly back to lockout."
    ],
    "safetyTips": [
      "Use a spotter or safety pins for heavy sets.",
      "Keep glutes on the bench.",
      "Do not bounce the bar off the chest."
    ],
    "createdBy": "club"
  },
  {
    "id": "incline-dumbbell-press",
    "name": "Incline Dumbbell Press (30°)",
    "muscleGroup": "Chest",
    "group": "pec",
    "target": "Clavicular Pectoral Head",
    "secondary": "Triceps",
    "equipment": "Dumbbells",
    "equipmentDetail": "Adjustable Bench & DBs",
    "difficulty": "Intermediate",
    "image": "/images/ex-incline-db.jpg",
    "videoUrl": "https://www.youtube-nocookie.com/embed/8iPEnn-ltC8",
    "cue": "Full stretch ROM",
    "tempo": "3-1-1-0",
    "defaults": {
      "sets": 3,
      "reps": "8 - 10",
      "load": 34,
      "rpe": 8,
      "rest": 90
    },
    "steps": [
      "Set the bench to 30°.",
      "Press dumbbells up over the upper chest.",
      "Lower slowly to a deep stretch.",
      "Press back up without clanking the bells."
    ],
    "safetyTips": [
      "Maintain a 45° elbow flare angle.",
      "Kick the dumbbells up with your knees to get into position."
    ],
    "createdBy": "club"
  },
  {
    "id": "weighted-dips",
    "name": "Weighted Dips",
    "muscleGroup": "Arms",
    "group": "tri",
    "target": "Lower Pectorals / Triceps",
    "secondary": "Anterior Deltoids",
    "equipment": "Bodyweight",
    "equipmentDetail": "Dip Station & Belt",
    "difficulty": "Advanced",
    "image": "/images/ex-dips.jpg",
    "videoUrl": "https://www.youtube-nocookie.com/embed/2z8JmcrW-As",
    "cue": "Slight forward torso lean",
    "tempo": "2-0-1-0",
    "defaults": {
      "sets": 3,
      "reps": "8 - 12",
      "load": 20,
      "rpe": 9,
      "rest": 90
    },
    "steps": [
      "Support yourself at the top of the bars.",
      "Lean slightly forward and lower until shoulders are just below elbows.",
      "Press back to lockout."
    ],
    "safetyTips": [
      "Stop if you feel shoulder pain at the bottom.",
      "Add weight only after 12 clean bodyweight reps."
    ],
    "createdBy": "club"
  },
  {
    "id": "cable-lateral-raise",
    "name": "Cable Lateral Raise",
    "muscleGroup": "Shoulders",
    "group": "delt",
    "target": "Lateral Deltoids",
    "secondary": "Upper Traps",
    "equipment": "Cable",
    "equipmentDetail": "Single Low Pulley",
    "difficulty": "Beginner",
    "image": "/images/ex-lateral-raise.jpg",
    "videoUrl": "https://www.youtube-nocookie.com/embed/PPrzBWZDOhA",
    "cue": "Behind back cuff setup",
    "tempo": "2-0-1-1",
    "defaults": {
      "sets": 4,
      "reps": "12 - 15",
      "load": 12.5,
      "rpe": 8.5,
      "rest": 60
    },
    "steps": [
      "Stand side-on to the cable with the handle behind you.",
      "Raise the arm out to shoulder height.",
      "Lower slowly."
    ],
    "safetyTips": [
      "Do not swing your torso.",
      "Keep a slight bend in the elbow."
    ],
    "createdBy": "club"
  },
  {
    "id": "rope-face-pull",
    "name": "Rope Cable Face Pull",
    "muscleGroup": "Shoulders",
    "group": "delt",
    "target": "Posterior Deltoids & Rotators",
    "secondary": "Mid Traps",
    "equipment": "Cable",
    "equipmentDetail": "High Cable Attachment",
    "difficulty": "All Levels",
    "image": "/images/ex-face-pull.jpg",
    "videoUrl": "https://www.youtube-nocookie.com/embed/rep-qVOkqgk",
    "cue": "External rotation at peak",
    "tempo": "2-0-1-2",
    "defaults": {
      "sets": 3,
      "reps": "15 - 20",
      "load": 35,
      "rpe": 7.5,
      "rest": 60
    },
    "steps": [
      "Set the rope at face height.",
      "Pull towards your forehead, splitting the rope.",
      "Rotate hands back at the peak, then return slowly."
    ],
    "safetyTips": [
      "Keep elbows high with external humeral rotation.",
      "Use a light load and full control."
    ],
    "createdBy": "club"
  },
  {
    "id": "weighted-pull-up",
    "name": "Weighted Pull-Up",
    "muscleGroup": "Back",
    "group": "back",
    "target": "Latissimus Dorsi",
    "secondary": "Biceps",
    "equipment": "Bodyweight",
    "equipmentDetail": "Pull-up Bar & Dip Belt",
    "difficulty": "Advanced",
    "image": "/images/ex-pull-up.jpg",
    "videoUrl": "https://www.youtube-nocookie.com/embed/eGo4IYlbE5g",
    "cue": "Full dead hang each rep",
    "tempo": "2-1-1-1",
    "defaults": {
      "sets": 4,
      "reps": "6 - 8",
      "load": 15,
      "rpe": 8.5,
      "rest": 120
    },
    "steps": [
      "Hang with a pronated grip, shoulder-width.",
      "Pull until the chest approaches the bar.",
      "Lower to a full dead hang."
    ],
    "safetyTips": [
      "Avoid kipping with added weight.",
      "Chest touches bar at peak contraction."
    ],
    "createdBy": "club"
  },
  {
    "id": "seated-cable-row",
    "name": "Seated Cable Row (Neutral Grip)",
    "muscleGroup": "Back",
    "group": "back",
    "target": "Rhomboids & Mid Traps",
    "secondary": "Lats, Biceps",
    "equipment": "Cable",
    "equipmentDetail": "Dual Cable Pulley",
    "difficulty": "Beginner",
    "image": "/images/ex-cable-row.jpg",
    "videoUrl": "https://www.youtube-nocookie.com/embed/GZbfZ033f74",
    "cue": "Neutral grip, squeeze",
    "tempo": "2-0-1-1",
    "defaults": {
      "sets": 3,
      "reps": "10 - 12",
      "load": 60,
      "rpe": 8,
      "rest": 90
    },
    "steps": [
      "Sit tall with a slight knee bend.",
      "Row the handle to your lower ribs.",
      "Hold the squeeze for 1 second, then extend."
    ],
    "safetyTips": [
      "Do not round the lower back.",
      "Emphasize 1-second rhomboid squeeze."
    ],
    "createdBy": "club"
  },
  {
    "id": "barbell-curl",
    "name": "Barbell Curl",
    "muscleGroup": "Arms",
    "group": "bi",
    "target": "Biceps Brachii",
    "secondary": "Forearms",
    "equipment": "Barbell",
    "equipmentDetail": "EZ or Straight Bar",
    "difficulty": "Beginner",
    "image": "/images/ex-curl.jpg",
    "videoUrl": "https://www.youtube-nocookie.com/embed/kwG2ipFRgfo",
    "cue": "No torso swing",
    "tempo": "2-0-1-1",
    "defaults": {
      "sets": 3,
      "reps": "10 - 12",
      "load": 35,
      "rpe": 8,
      "rest": 60
    },
    "steps": [
      "Stand with elbows by your sides.",
      "Curl the bar to shoulder height.",
      "Lower under control."
    ],
    "safetyTips": [
      "Keep elbows still.",
      "Reduce load if you need to lean back."
    ],
    "createdBy": "club"
  },
  {
    "id": "back-squat",
    "name": "Back Squat",
    "muscleGroup": "Legs",
    "group": "legs",
    "target": "Quads / Glutes",
    "secondary": "Hamstrings, Core",
    "equipment": "Barbell",
    "equipmentDetail": "Squat Rack",
    "difficulty": "Intermediate",
    "image": "/images/ex-squat.jpg",
    "videoUrl": "https://www.youtube-nocookie.com/embed/ultWZbUMPL8",
    "cue": "Break parallel",
    "tempo": "3-1-1-0",
    "defaults": {
      "sets": 4,
      "reps": "5 - 6",
      "load": 120,
      "rpe": 8.5,
      "rest": 180
    },
    "steps": [
      "Bar on upper back, feet shoulder-width.",
      "Brace and sit down until hips pass knee level.",
      "Drive up through mid-foot."
    ],
    "safetyTips": [
      "Set safety bars at the right height.",
      "Keep knees tracking over toes."
    ],
    "createdBy": "club"
  }
];
