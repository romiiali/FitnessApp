import { useEffect } from "react";

/**
 * Sets the browser tab title to "<title> | Fit 99" while the page is open.
 *
 * @param {string} [title]  page name; empty gives just "Fit 99"
 * @example usePageTitle("Workouts");
 */
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Fit 99` : "Fit 99";
  }, [title]);
}
