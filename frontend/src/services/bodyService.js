import { get, post, toQuery } from "./apiClient";

// Read side: used by the Dashboard InBody card and the Profile page.
// Oldest first (_sort date, no _order), so a chart reads left to right.
export function listBodyMetrics(userId, options) {
  return get(`/bodyMetrics${toQuery({ userId, _sort: "date" })}`, options);
}

// "Log weight" on the Profile page (L5).
// No id in the body: json-server creates it.
export function createBodyMetric(metric, options) {
  return post("/bodyMetrics", metric, options);
}