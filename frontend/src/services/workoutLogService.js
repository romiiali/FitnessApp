import { del, get, post, toQuery } from "./apiClient";

// Finished workouts of one user, newest first.
export function listWorkoutLogs(userId, options) {
  return get(`/workoutLogs${toQuery({ userId, _sort: "date", _order: "desc" })}`, options);
}

export function createWorkoutLog(log, options) {
  return post("/workoutLogs", log, options);
}

export function deleteWorkoutLog(id, options) {
  return del(`/workoutLogs/${id}`, options);
}