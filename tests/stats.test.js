// Rahma: pure dashboard maths in utils/stats.js.
import { exerciseHistory, logTonnage, setsPerMuscleGroup, sinceDate, streakDays, totals, weeklyActivity } from "../frontend/src/utils/stats";
import { daysAgoISO, todayISO } from "../frontend/src/utils/date";

const set = (muscleGroup, reps, load, exerciseId = "x") => ({ exerciseId, muscleGroup, reps, load });
const log = (daysAgo, sets, extra = {}) => ({ date: daysAgoISO(daysAgo), durationMin: 50, calories: 400, sets, ...extra });

test("logTonnage = reps x load over all sets", () => {
  expect(logTonnage(log(0, [set("Chest", 8, 100), set("Chest", 5, 20)]))).toBe(900);
  expect(logTonnage({ sets: [] })).toBe(0);
});

test("totals adds workouts, minutes, calories and tonnage", () => {
  const logs = [log(1, [set("Chest", 10, 50)]), log(2, [set("Legs", 5, 100)])];
  expect(totals(logs)).toEqual({ workouts: 2, minutes: 100, calories: 800, tonnage: 1000 });
  expect(totals([])).toEqual({ workouts: 0, minutes: 0, calories: 0, tonnage: 0 });
});

test("sinceDate keeps logs on or after the date", () => {
  const logs = [log(40, []), log(10, []), log(0, [])];
  expect(sinceDate(logs, daysAgoISO(29))).toHaveLength(2);
});

describe("streakDays", () => {
  test("counts days in a row ending today", () => {
    expect(streakDays([log(0, []), log(1, []), log(2, []), log(4, [])])).toBe(3);
  });
  test("still counts when the last workout was yesterday", () => {
    expect(streakDays([log(1, []), log(2, [])])).toBe(2);
  });
  test("is 0 when the last workout was 2 days ago", () => {
    expect(streakDays([log(2, []), log(3, [])])).toBe(0);
  });
  test("two workouts on one day count once", () => {
    expect(streakDays([log(0, []), log(0, [])])).toBe(1);
  });
});

test("weeklyActivity gives 7 days, oldest first, today last", () => {
  const week = weeklyActivity([log(0, [set("Legs", 10, 100)]), log(3, [set("Chest", 10, 50)])]);
  expect(week).toHaveLength(7);
  expect(week[6]).toMatchObject({ date: todayISO(), today: true, tonnage: 1, focus: "lower" });
  expect(week[3]).toMatchObject({ focus: "upper", tonnage: 0.5 });
  expect(week[0]).toMatchObject({ focus: "rest", tonnage: 0, minutes: 0 });
});

test("setsPerMuscleGroup counts sets, most first", () => {
  const logs = [log(0, [set("Chest", 8, 1), set("Legs", 8, 1), set("Chest", 8, 1)]), log(1, [set(undefined, 8, 1)])];
  expect(setsPerMuscleGroup(logs)).toEqual([
    { name: "Chest", value: 2 },
    { name: "Legs", value: 1 },
    { name: "Other", value: 1 },
  ]);
});

test("exerciseHistory finds sessions, last date, last load and best set", () => {
  const logs = [
    log(5, [set("Chest", 8, 100, "bench"), set("Chest", 6, 105, "bench")]),
    log(1, [set("Chest", 8, 102.5, "bench"), set("Legs", 5, 140, "squat")]),
  ];
  expect(exerciseHistory(logs, "bench")).toEqual({
    sessions: 2,
    lastDate: daysAgoISO(1),
    lastLoad: 102.5,
    best: set("Chest", 6, 105, "bench"),
  });
  expect(exerciseHistory(logs, "deadlift")).toEqual({ sessions: 0, lastDate: null, lastLoad: null, best: null });
});
