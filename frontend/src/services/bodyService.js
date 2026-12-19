import { get, toQuery } from "./apiClient";

// Read side only, used by the Dashboard InBody card.
// Lama adds "Log weight" (create) here for the Profile page (L5).
export function listBodyMetrics(userId, options) {
  return get(`/bodyMetrics${toQuery({ userId, _sort: "date" })}`, options);
}
