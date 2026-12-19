import { get, toQuery } from "./apiClient";

// One finished workout:
// { id, userId, date "YYYY-MM-DD", routineTitle, durationMin, calories,
//   sets: [{ exerciseId, name, muscleGroup, reps, load }] }   (completed sets only)
// Read side only, used by the Dashboard and the exercise history panel.
// Lama adds create/delete here for logging workouts (L3).
export function listWorkoutLogs(userId, options) {
  return get(`/workoutLogs${toQuery({ userId, _sort: "date" })}`, options);
}
