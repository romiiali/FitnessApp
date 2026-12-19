// Omar's body scans. Shape: { userId, date, weight (kg), bodyFat (%), muscleMass (kg) }

module.exports = (daysAgo) => [
  { id: 1, userId: 1, date: daysAgo(60), weight: 84.2, bodyFat: 17.8, muscleMass: 38.9 },
  { id: 2, userId: 1, date: daysAgo(30), weight: 83.1, bodyFat: 16.9, muscleMass: 39.3 },
  { id: 3, userId: 1, date: daysAgo(4), weight: 82.4, bodyFat: 16.1, muscleMass: 39.8 },
];
