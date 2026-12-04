import { useEffect, useState } from "react";

const STORAGE_KEY = "fit99-theme";

function readSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch (error) {
    return "light";
  }
  return "light";
}

export default function useTheme() {
  const [theme, setTheme] = useState(readSavedTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      // Private mode can block storage; the theme still works for this visit.
    }
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }

  return { theme, isDark: theme === "dark", toggleTheme };
}
