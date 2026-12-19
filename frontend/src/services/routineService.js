import { del, get, patch, post, toQuery } from "./apiClient";

// All routines of one user. The page sorts them.
export function listRoutines(userId, options) {
  return get(`/routines${toQuery({ userId })}`, options);
}

export function getRoutine(id, options) {
  return get(`/routines/${id}`, options);
}

export function createRoutine(routine, options) {
  return post("/routines", routine, options);
}

export function updateRoutine(id, changes, options) {
  return patch(`/routines/${id}`, changes, options);
}

export function deleteRoutine(id, options) {
  return del(`/routines/${id}`, options);
}