// Text is wrapped in quotes and any quote inside it is doubled,
// otherwise a comma in a note would break the CSV columns.
export function csvCell(value) {
  if (typeof value === "number") return String(value);
  const text = String(value ?? "");
  return `"${text.replace(/"/g, '""')}"`;
}

export function toCsv(headers, rows) {
  return [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
}

export function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function exportJson(filename, data) {
  downloadFile(filename, JSON.stringify(data, null, 2), "application/json");
}

// One CSV line per set. The BOM at the start makes Excel read accents correctly.
export function exportWorkoutsCsv(filename, logs) {
  const headers = ["Date", "Workout", "Duration (min)", "Calories (estimated)", "Exercise", "Muscle group", "Load (kg)", "Reps", "RPE"];
  const rows = [];
  logs.forEach((log) => {
    log.sets.forEach((set) => {
      rows.push([log.date, log.title, log.durationMin, log.calories, set.name, set.muscleGroup, set.load, set.reps, set.rpe]);
    });
  });
  downloadFile(filename, "\uFEFF" + toCsv(headers, rows), "text/csv;charset=utf-8");
}