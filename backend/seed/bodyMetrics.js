// Omar's body scans. Shape: { userId, date, weight (kg), bodyFat (%), muscleMass (kg) }
// Spread over a year so the 30 / 90 / Yearly switch shows different points.

module.exports = (daysAgo) => [
  { id: 1, userId: 1, date: daysAgo(330), weight: 87.5, bodyFat: 21.5, muscleMass: 37.2 },
  { id: 2, userId: 1, date: daysAgo(240), weight: 86.1, bodyFat: 20.4, muscleMass: 37.8 },
  { id: 3, userId: 1, date: daysAgo(160), weight: 85.0, bodyFat: 19.3, muscleMass: 38.2 },
  { id: 4, userId: 1, date: daysAgo(100), weight: 84.6, bodyFat: 18.5, muscleMass: 38.6 },
  { id: 5, userId: 1, date: daysAgo(60), weight: 84.2, bodyFat: 17.8, muscleMass: 38.9 },
  { id: 6, userId: 1, date: daysAgo(30), weight: 83.1, bodyFat: 16.9, muscleMass: 39.3 },
  { id: 7, userId: 1, date: daysAgo(14), weight: 82.8, bodyFat: 16.5, muscleMass: 39.5 },
  { id: 8, userId: 1, date: daysAgo(4), weight: 82.4, bodyFat: 16.1, muscleMass: 39.8 },
];