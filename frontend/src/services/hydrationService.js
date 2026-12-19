import { del, get, post, toQuery } from "./apiClient";

// Water entries of one user on one date ("YYYY-MM-DD"), oldest first.
export function listHydrationByDate(userId, date, options) {
  return get(`/hydrationLogs${toQuery({ userId, date, _sort: "id" })}`, options);
}

// One entry = one tap on +250 or +500: { userId, date, amountMl }
export function addHydration(entry, options) {
  return post("/hydrationLogs", entry, options);
}

// Undo removes the last entry.
export function deleteHydration(id, options) {
  return del(`/hydrationLogs/${id}`, options);
}