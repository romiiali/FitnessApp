import { useEffect } from "react";

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Fit 99` : "Fit 99";
  }, [title]);
}
