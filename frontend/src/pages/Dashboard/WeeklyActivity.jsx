import { useState } from "react";
import ChartCard from "../../components/charts/ChartCard";
import WeeklyBarChart from "../../components/charts/WeeklyBarChart";
import FilterChips from "../../components/ui/FilterChips";
import { useTheme } from "../../context/ThemeContext";

const metrics = {
  tonnage: { label: "Tonnage", unit: "t" },
  minutes: { label: "Duration", unit: "min" },
  calories: { label: "Calories", unit: "kcal" },
};

const FOCUS_COLORS = {
  light: { upper: "#0ea5e9", lower: "#06b6d4", rest: "#cbd5e1" },
  dark: { upper: "#38bdf8", lower: "#22d3ee", rest: "#334155" },
};

// data: the last 7 days from utils/stats weeklyActivity
export default function WeeklyActivity({ data }) {
  const [metric, setMetric] = useState("tonnage");
  const { isDark } = useTheme();
  const focusColors = FOCUS_COLORS[isDark ? "dark" : "light"];
  const { unit } = metrics[metric];
  const total = Math.round(data.reduce((sum, d) => sum + d[metric], 0) * 10) / 10;

  return (
    <ChartCard
      title="Weekly Activity"
      subtitle={`Last 7 days: ${total} ${unit}`}
      legend={[
        { label: "Upper Focus", color: focusColors.upper },
        { label: "Lower Focus", color: focusColors.lower },
      ]}
      actions={
        <FilterChips
          label="Chart metric"
          options={Object.entries(metrics).map(([value, m]) => ({ value, label: m.label }))}
          value={metric}
          onChange={setMetric}
        />
      }
    >
      <WeeklyBarChart data={data} dataKey={metric} unit={unit} colors={focusColors} />
    </ChartCard>
  );
}
