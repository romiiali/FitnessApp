import { get } from "./apiClient";

// Curated programs are read-only.
export function listPrograms(options) {
  return get("/programs", options);
}

export function getProgram(id, options) {
  return get(`/programs/${id}`, options);
}
