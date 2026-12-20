/**
 * Optimistic update: show the change on screen at once, then save it.
 * If the server says no (or cannot be reached), the old data comes back and onError runs,
 * so the page never shows something that was not saved.
 *
 * @template T, R
 * @param {object} options
 * @param {T} options.previous  the data before the change (used to roll back)
 * @param {T} options.next  the data to show right away
 * @param {(data: T) => void} options.setData  e.g. the setData from useFetch
 * @param {() => Promise<R>} options.request  the API call that saves the change
 * @param {(result: R) => void} [options.onSuccess]  e.g. swap a temporary id for the real one
 * @param {(error: Error) => void} [options.onError]  e.g. show an error toast
 * @returns {Promise<boolean>} true when the change was saved, false when it was rolled back
 *
 * @example
 * optimistic({
 *   previous: meals.data,
 *   next: meals.data.filter((m) => m.id !== meal.id),
 *   setData: meals.setData,
 *   request: () => deleteMeal(meal.id),
 *   onError: (err) => showToast(err.message, "error"),
 * });
 */
export async function optimistic({ previous, next, setData, request, onSuccess, onError }) {
  setData(next);
  try {
    const result = await request();
    if (onSuccess) onSuccess(result);
    return true;
  } catch (error) {
    setData(previous);
    if (onError) onError(error);
    return false;
  }
}

// Temporary id for a record that is shown before the server has given it a real id.
export const tempId = () => `temp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
export const isTempId = (id) => String(id).startsWith("temp-");
