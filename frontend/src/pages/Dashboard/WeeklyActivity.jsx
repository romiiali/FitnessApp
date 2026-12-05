import { useState } from "react";
import ChartCard from "../../components/charts/ChartCard";
import WeeklyBarChart from "../../components/charts/WeeklyBarChart";
import FilterChips from "../../components/ui/FilterChips";
import { weeklyActivity } from "../../data/weeklyStats";

const metrics = {
  tonnage: { label: "Tonnage", unit: "t" },
  minutes: { label: "Duration", unit: "min" },
  calories: { label: "Calories", unit: "kcal" },
};

const focusColors = { upper: "#0ea5e9", lower: "#06b6d4", rest: "#cbd5e1", planned: "#e2e8f0" };

export default function WeeklyActivity() {
  const [metric, setMetric] = useState("tonnage");
  const { unit } = metrics[metric];
  const total = Math.round(weeklyActivity.reduce((sum, d) => sum + d[metric], 0) * 10) / 10;

  return (
    <ChartCard
      title="Weekly Activity"
      subtitle={`Total this week: ${total} ${unit}`}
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
      <WeeklyBarChart data={weeklyActivity} dataKey={metric} unit={unit} colors={focusColors} />
    </ChartCard>
  );
}
