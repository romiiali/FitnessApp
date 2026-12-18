import { del, get, patch, post, toQuery } from "./apiClient";

// Meals of one user on one date ("YYYY-MM-DD"), in time order.
export function listMealsByDate(userId, date, options) {
  return get(`/meals${toQuery({ userId, date, _sort: "time" })}`, options);
}

// Meals between two dates, both included (used for 7-day charts).
export function listMealsInRange(userId, from, to, options) {
  return get(`/meals${toQuery({ userId, date_gte: from, date_lte: to, _sort: "date" })}`, options);
}

export function getMeal(id, options) {
  return get(`/meals/${id}`, options);
}

export function createMeal(meal, options) {
  return post("/meals", meal, options);
}

export function updateMeal(id, changes, options) {
  return patch(`/meals/${id}`, changes, options);
}

export function deleteMeal(id, options) {
  return del(`/meals/${id}`, options);
}
