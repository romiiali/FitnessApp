import { useState } from "react";

/**
 * useState that is also saved in localStorage (as JSON), so the value survives a refresh.
 * If storage is blocked (private mode) it still works for this visit.
 *
 * @template T
 * @param {string} key  localStorage key
 * @param {T} initialValue  used when nothing is saved yet
 * @returns {[T, (next: T | ((current: T) => T)) => void]}
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setAndSave = (next) => {
    const newValue = typeof next === "function" ? next(value) : next;
    setValue(newValue);
    try {
      localStorage.setItem(key, JSON.stringify(newValue));
    } catch {}
  };

  return [value, setAndSave];
}