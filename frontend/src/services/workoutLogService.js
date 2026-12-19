<<<<<<< HEAD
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
=======
import { get, toQuery } from "./apiClient";

// One finished workout:
// { id, userId, date "YYYY-MM-DD", routineTitle, durationMin, calories,
//   sets: [{ exerciseId, name, muscleGroup, reps, load }] }   (completed sets only)
// Read side only, used by the Dashboard and the exercise history panel.
// Lama adds create/delete here for logging workouts (L3).
export function listWorkoutLogs(userId, options) {
  return get(`/workoutLogs${toQuery({ userId, _sort: "date" })}`, options);
}
>>>>>>> origin/master
