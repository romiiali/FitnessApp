import { Profiler } from "react";

/**
 * Measures how often a part of the page re-renders, for the performance bonus report.
 * Works only in development (`npm start`); in a production build it renders the children as they are.
 *
 * Results are kept in `window.__fit99Profile[id]`:
 * `{ commits, totalMs }`. Open the browser console and type `__fit99Profile` to read them.
 *
 * @param {{ id: string, children: React.ReactNode }} props
 */
export default function RenderProfiler({ id, children }) {
  if (process.env.NODE_ENV === "production") return children;

  const onRender = (profilerId, phase, actualDuration) => {
    const store = (window.__fit99Profile = window.__fit99Profile || {});
    const entry = (store[profilerId] = store[profilerId] || { commits: 0, totalMs: 0 });
    entry.commits += 1;
    entry.totalMs = Math.round((entry.totalMs + actualDuration) * 100) / 100;
  };

  return (
    <Profiler id={id} onRender={onRender}>
      {children}
    </Profiler>
  );
}
