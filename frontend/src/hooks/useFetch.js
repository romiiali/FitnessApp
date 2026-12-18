import { useCallback, useEffect, useState } from "react";

/**
 * Loads data from a service and tracks loading and error state.
 *
 * @param {(signal: AbortSignal) => Promise<any>} fetcher  calls a service and passes the signal on
 * @param {Array} deps  values that should trigger a new request when they change
 * @returns {{ data: any, loading: boolean, error: Error|null, refetch: () => void, setData: Function }}
 *
 * @example
 * const { data, loading, error, refetch } = useFetch((signal) => getMeal(id, { signal }), [id]);
 */
export default function useFetch(fetcher, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetcher(controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) setData(result);
      })
      .catch((err) => {
        // Leaving the page aborts the request: that is not an error to show.
        if (err.name === "AbortError" || controller.signal.aborted) return;
        setError(err);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
    // The caller lists what the fetcher depends on, like useEffect's own deps.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt]);

  const refetch = useCallback(() => setAttempt((count) => count + 1), []);

  return { data, loading, error, refetch, setData };
}
