/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}", "./public/index.html"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "sans-serif"],
        headline: ["Outfit", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          DEFAULT: "#0369a1",
          strong: "#075985",
          light: "#7dd3fc",
        },
        accent: {
          DEFAULT: "#0891b2",
          strong: "#0e7490",
          light: "#cffafe",
        },
        night: {
          DEFAULT: "#0a0e1a",
          header: "#0f1524",
          input: "#111828",
          card: "#141c2e",
          hover: "#1a2438",
          line: "#2a3a48",
          edge: "#516a7d",
        },
        ice: {
          DEFAULT: "#7dd3fc",
          strong: "#38bdf8",
          soft: "#c8eaff",
        },
        ink: "#001f2e",
        mist: {
          DEFAULT: "#a0b4c4",
          dim: "#7d93a4",
        },
        frost: {
          DEFAULT: "#e0e8f0",
          dim: "#c0d8e8",
        },
      },
    },
  },
  plugins: [],
};
