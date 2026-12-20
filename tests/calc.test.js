// Lama: Routine Builder maths in utils/calc.js.
import {
  estimateCalories, fatigueDistribution, loadBalance, percentOf, plannedMinutes, repsAverage, rpeClasses, totalRestSeconds, totalSets, totalTonnage, workloadDensity,
} from "../frontend/src/utils/calc";

const rows = [
  { sets: 4, reps: "6 - 8", load: 100, rest: 120, group: "chest" },
  { sets: 2, reps: "10", load: 20, rest: 60, group: "triceps" },
];

test("repsAverage reads numbers and ranges", () => {
  expect(repsAverage("6 - 8")).toBe(7);
  expect(repsAverage(12)).toBe(12);
  expect(repsAverage("8-12")).toBe(10);
  expect(repsAverage("abc")).toBe(0);
});

test("sets, rest and tonnage of the whole routine", () => {
  expect(totalSets(rows)).toBe(6);
  expect(totalRestSeconds(rows)).toBe(4 * 120 + 2 * 60);
  expect(totalTonnage(rows)).toBe(4 * 100 * 7 + 2 * 20 * 10);
});

test("planned minutes = rest + 45 s per set", () => {
  expect(plannedMinutes(rows)).toBe(Math.round((600 + 6 * 45) / 60));
  expect(plannedMinutes([])).toBe(0);
  expect(workloadDensity([])).toBe(0);
});

test("fatigue distribution and load balance", () => {
  expect(fatigueDistribution(rows)).toEqual([
    { group: "chest", percent: 67 },
    { group: "triceps", percent: 33 },
  ]);
  expect(loadBalance(rows)).toBe("Heavy on one muscle group");
  expect(loadBalance([{ sets: 1, group: "a" }, { sets: 1, group: "b" }])).toBe("Balanced Load");
  expect(loadBalance([])).toBe("No movements yet");
});

test("RPE colours", () => {
  expect(rpeClasses(9.5)).toContain("rose");
  expect(rpeClasses(8)).toContain("amber");
  expect(rpeClasses(7)).toContain("emerald");
});

test("percentOf and estimated calories", () => {
  expect(percentOf(146, 180)).toBe(81);
  expect(percentOf(5, 0)).toBe(0);
  expect(estimateCalories(60, 80)).toBe(480); // 6 MET x 80 kg x 1 h
});
