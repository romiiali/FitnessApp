// Demo accounts. Phones are digits only so GET /users?phone=... matches exactly.
// Passcodes are plain text because json-server has no hashing: demo data only.
module.exports = () => [
  {
    id: 1,
    name: "Omar Hassan",
    phone: "1004821937",
    email: "omar@fit99.test",
    passcode: "992482",
    goal: "Build muscle",
    branch: "zamalek",
    plan: "All-Access Tier 1",
    tier: "Pro Athlete",
    joined: "2024-01-14",
    targets: { kcal: 2200, protein: 180, carbs: 220, fats: 65, waterMl: 3000, weightKg: 78 },
  },
  {
    id: 2,
    name: "Karim Adel",
    phone: "1015550142",
    email: "karim@fit99.test",
    passcode: "123456",
    goal: "General fitness",
    branch: "new-cairo",
    plan: "Staff",
    tier: "Coach",
    joined: "2023-06-01",
    targets: { kcal: 2500, protein: 160, carbs: 280, fats: 75, waterMl: 3500, weightKg: 80 },
  },
];
