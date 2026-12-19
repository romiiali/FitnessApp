import { del, get, post, toQuery } from "./apiClient";

// One finished workout:
// { id, userId, date "YYYY-MM-DD", routineTitle, durationMin, calories,
//   sets: [{ exerciseId, name, muscleGroup, reps, load }] }   (completed sets only)

// Read side, used by the Dashboard and the exercise history panel.
export function listWorkoutLogs(userId, options) {
  return get(`/workoutLogs${toQuery({ userId, _sort: "date" })}`, options);
}

export function createWorkoutLog(log, options) {
  return post("/workoutLogs", log, options);
}

export function deleteWorkoutLog(id, options) {
  return del(`/workoutLogs/${id}`, options);
}