import { useEffect, useState } from "react";

/**
 * Returns `value`, but only after it has stopped changing for `delay` ms.
 * Used by the exercise search: the list (and the URL) update once typing pauses,
 * not on every key press.
 *
 * @template T
 * @param {T} value  the fast-changing value, e.g. the text in a search box
 * @param {number} [delay=300]  quiet time in milliseconds
 * @returns {T} the last value that stayed the same for `delay` ms
 *
 * @example
 * const [search, setSearch] = useState("");
 * const debouncedSearch = useDebounce(search, 300);
 */
export default function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
