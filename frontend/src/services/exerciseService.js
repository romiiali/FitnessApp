import { del, get, patch, post } from "./apiClient";

// Club exercises have createdBy "club" and are read-only.
// Exercises a member adds have createdBy = their user id.

export function listExercises(options) {
  return get("/exercises", options);
}

export function getExercise(id, options) {
  return get(`/exercises/${id}`, options);
}

// No id in the body: json-server creates it.
export function createExercise(exercise, options) {
  return post("/exercises", exercise, options);
}

export function updateExercise(id, changes, options) {
  return patch(`/exercises/${id}`, changes, options);
}

export function deleteExercise(id, options) {
  return del(`/exercises/${id}`, options);
}

export function isOwnExercise(exercise, user) {
  return Boolean(exercise && user) && String(exercise.createdBy) === String(user.id);
}
