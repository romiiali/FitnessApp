// All dates in the API are local "YYYY-MM-DD" text.
// Never use toISOString() for this: it converts to UTC, so a meal logged at
// 00:30 in Cairo (UTC+2/+3) would be saved on the day before.

export function toISODate(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function todayISO() {
  return toISODate(new Date());
}

export function daysAgoISO(n) {
  const date = new Date();
  date.setDate(date.getDate() - n);
  return toISODate(date);
}

// "2026-12-18" -> "Fri, Dec 18" (parsed as local time, not UTC)
export function formatISODate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}
