import ChartCard from "../../components/charts/ChartCard";
import MuscleDistributionPie from "../../components/charts/MuscleDistributionPie";
import { useTheme } from "../../context/ThemeContext";

// One colour per muscle group; brighter shades on the dark theme.
const COLORS = {
  light: { Chest: "#0284c7", Back: "#0891b2", Legs: "#7c3aed", Shoulders: "#0ea5e9", Arms: "#4f46e5", Core: "#d97706", Cardio: "#059669", Other: "#64748b" },
  dark: { Chest: "#38bdf8", Back: "#22d3ee", Legs: "#a78bfa", Shoulders: "#7dd3fc", Arms: "#818cf8", Core: "#fbbf24", Cardio: "#34d399", Other: "#94a3b8" },
};

// data: [{ name, value }] from utils/stats setsPerMuscleGroup
export default function MusclePieChart({ data }) {
  const { isDark } = useTheme();
  const palette = COLORS[isDark ? "dark" : "light"];
  const colored = data.map((d) => ({ ...d, color: palette[d.name] || palette.Other }));

  return (
    <ChartCard title="Muscle Distribution" subtitle="Share of sets, last 30 days">
      <MuscleDistributionPie data={colored} />
    </ChartCard>
  );
}
