// Pure rules for the exercise form (no React), so they are easy to test.
import { repsAverage } from "../../utils/calc";

export const FIELD_ORDER = ["name", "muscleGroup", "equipment", "difficulty", "target", "steps", "videoUrl", "sets", "reps", "load", "rest"];

export const EMPTY_FORM = {
  name: "",
  muscleGroup: "",
  equipment: "",
  difficulty: "",
  target: "",
  steps: "",
  safetyTips: "",
  videoUrl: "",
  sets: "3",
  reps: "10",
  load: "0",
  rest: "90",
};

const YOUTUBE_EMBED = /^https:\/\/www\.youtube(-nocookie)?\.com\/embed\/[\w-]{11}(\?.*)?$/;

// One item per non-empty line
export function toLines(text) {
  return text.split("\n").map((line) => line.trim()).filter(Boolean);
}

function inRange(value, min, max) {
  const n = Number(value);
  return value !== "" && Number.isFinite(n) && n >= min && n <= max;
}

export function validateExercise(form) {
  const errors = {};
  if (form.name.trim().length < 3) errors.name = "Name must be at least 3 letters.";
  if (!form.muscleGroup) errors.muscleGroup = "Choose a muscle group.";
  if (!form.equipment) errors.equipment = "Choose the equipment.";
  if (!form.difficulty) errors.difficulty = "Choose a difficulty.";
  if (!form.target.trim()) errors.target = "Enter the main target muscle.";
  if (toLines(form.steps).length === 0) errors.steps = "Add at least one step (one per line).";
  if (form.videoUrl.trim() && !YOUTUBE_EMBED.test(form.videoUrl.trim())) {
    errors.videoUrl = "Use a YouTube embed link, like https://www.youtube.com/embed/rT7DgCr-3pg.";
  }
  if (!inRange(form.sets, 1, 10) || !Number.isInteger(Number(form.sets))) errors.sets = "Sets must be a whole number from 1 to 10.";
  const reps = repsAverage(form.reps);
  if (reps < 1 || reps > 50) errors.reps = "Reps must be a number like 8 or a range like 6 - 8 (1 to 50).";
  if (!inRange(form.load, 0, 1000)) errors.load = "Load must be 0 kg or more.";
  if (!inRange(form.rest, 15, 600)) errors.rest = "Rest must be between 15 and 600 seconds.";
  return errors;
}

// Form text -> the record saved in db.json
export function toExercise(form) {
  return {
    name: form.name.trim(),
    muscleGroup: form.muscleGroup,
    equipment: form.equipment,
    equipmentDetail: form.equipment,
    difficulty: form.difficulty,
    target: form.target.trim(),
    steps: toLines(form.steps),
    safetyTips: toLines(form.safetyTips),
    videoUrl: form.videoUrl.trim(),
    defaults: {
      sets: Number(form.sets),
      reps: form.reps.trim(),
      load: Number(form.load),
      rest: Number(form.rest),
    },
  };
}

// Saved record -> form text (edit mode)
export function toForm(exercise) {
  const d = exercise.defaults || {};
  return {
    name: exercise.name || "",
    muscleGroup: exercise.muscleGroup || "",
    equipment: exercise.equipment || "",
    difficulty: exercise.difficulty || "",
    target: exercise.target || "",
    steps: (exercise.steps || []).join("\n"),
    safetyTips: (exercise.safetyTips || []).join("\n"),
    videoUrl: exercise.videoUrl || "",
    sets: String(d.sets ?? EMPTY_FORM.sets),
    reps: String(d.reps ?? EMPTY_FORM.reps),
    load: String(d.load ?? EMPTY_FORM.load),
    rest: String(d.rest ?? EMPTY_FORM.rest),
  };
}
