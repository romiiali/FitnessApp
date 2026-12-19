// Logged-in athlete profile used by Navbar, Dashboard and Profile.
export const user = {
  id: 4821,
  name: "Omar Hassan",
  initials: "OH",
  avatar: "/images/avatar-omar.jpg",
  tier: "Pro Athlete",
  plan: "All-Access Tier 1",
  branch: "Zamalek Branch",
  location: "Fit 99 Zamalek VIP Wing",
  phase: "Hypertrophy Block II",
  coach: "Coach Karim El-Sayed",
  streakDays: 12,
  enrolled: "Jan 14, 2024",
  lastCalibration: "Today 07:15",
};

export const biometrics = [
  { key: "weight", label: "Weight", value: 82.4, unit: "kg", badge: "-3.1 kg trend", badgeTone: "emerald",
    note: "Goal: 78.0 kg (4.4 kg to goal)", progress: 68 },
  { key: "height", label: "Height", value: 178, unit: "cm", badge: "Standard", badgeTone: "sky",
    note: "Classification: 5' 10\" Tall", progress: 75 },
  { key: "bodyFat", label: "Body Fat", value: 18.6, unit: "%", badge: "-1.4%", badgeTone: "emerald",
    note: "Range: Fitness Optimal", progress: 58 },
  { key: "muscle", label: "Skeletal Muscle Mass", value: 38.2, unit: "kg", badge: "+0.9 kg", badgeTone: "sky",
    note: "Target: 39.0 kg peak", progress: 82 },
];

export const inbodyScan = {
  date: "Nov 18, 2024",
  bmi: 26.0,
  bmiLabel: "Normal / Athletic",
  rows: [
    { label: "Body Fat Percentage", value: "18.6%", change: "-1.8%", tone: "emerald", progress: 58 },
    { label: "Skeletal Muscle Mass", value: "38.2 kg", change: "+0.9 kg", tone: "sky", progress: 78 },
    { label: "Body Mass Index (BMI)", value: "26.0", change: "Normal / Athletic", tone: "slate", progress: 65 },
  ],
};

export const personalRecords = [
  { exercise: "Barbell Flat Bench Press", type: "Primary Compound Press", record: "102.5 kg x 6" },
  { exercise: "Barbell Back Squat", type: "Quad & Posterior Hypertrophy", record: "145.0 kg x 5" },
  { exercise: "Conventional Deadlift", type: "Full Posterior Chain", record: "185.0 kg x 3" },
  { exercise: "Strict Weighted Pull-Up", type: "Vertical Lats Compound", record: "+15.0 kg x 6" },
];

export const measurements = [
  { label: "Chest (Tense)", value: 108.5, change: "+1.5 cm vs baseline" },
  { label: "Arms (Flexed)", value: 39.5, change: "+0.8 cm vs baseline" },
  { label: "Waist (Navel)", value: 81.0, change: "-3.0 cm (Leaning down)" },
  { label: "Thighs (Upper)", value: 62.0, change: "+1.0 cm vs baseline" },
];

export const consistency = [
  { label: "Total Volume", value: 38.4, unit: "tons", note: "Across 14 training days", icon: "fitness_center" },
  { label: "Avg Session Time", value: 52, unit: "mins", note: "Optimum recovery rest pace", icon: "timer" },
  { label: "Visits This Month", value: 14, unit: "visits", note: "Target: 16 sessions minimum", icon: "door_front" },
];

export const readiness = {
  score: 92,
  label: "OPTIMAL",
  hrv: "74 ms (Elevated)", hrvProgress: 88,
  sleep: "7h 45m · 88% Recovery", sleepProgress: 84,
  note: "Central nervous system fully recovered. Target +2.5 kg overload on primary compound press.",
};

export const coachMessages = [
  { coach: "Coach Karim El-Sayed", initials: "CK", page: "dashboard",
    text: "Great bar path on yesterday's 102.5kg bench press. Today we shift focus to high-threshold mechanical tension on the incline dumbbells." },
  { coach: "Coach Karim Adel", initials: "KA", tag: "Biomechanics", page: "builder",
    text: "Focus on keeping the scapulae fully retracted throughout the paused bench presses. Do not sacrifice range of motion for extra load on the cable lateral raises." },
];

// Weight and body-fat history for the Profile chart (from the Phase 2 labels)
export const weightHistory = [
  { label: "Aug 01", weight: 85.5, bodyFat: 22.0 },
  { label: "Aug 20", weight: 85.0, bodyFat: 21.4 },
  { label: "Sep 10", weight: 84.4, bodyFat: 20.6 },
  { label: "Sep 30", weight: 83.8, bodyFat: 19.9 },
  { label: "Oct 15", weight: 83.1, bodyFat: 19.2 },
  { label: "Oct 31", weight: 82.4, bodyFat: 18.6 },
];
export const targetWeight = 78.0;