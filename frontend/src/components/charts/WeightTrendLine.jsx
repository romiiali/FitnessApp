import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useTheme } from "../../context/ThemeContext";

// data: [{ label, weight, bodyFat }]. The axes fit the data, so any user's numbers look right.
export default function WeightTrendLine({ data, target, height = 256 }) {
  const { isDark } = useTheme();
  const grid = isDark ? "#334155" : "#e0f2fe";
  const tick = isDark ? "#cbd5e1" : "#475569";

  const weights = data.map((d) => d.weight).concat(target);
  const fats = data.map((d) => d.bodyFat);
  const weightDomain = [Math.floor(Math.min(...weights) - 2), Math.ceil(Math.max(...weights) + 2)];
  const fatDomain = [Math.floor(Math.min(...fats) - 2), Math.ceil(Math.max(...fats) + 2)];

  return (
    <div
      style={{ height }}
      role="img"
      aria-label={`Line chart of weight and body fat. ${data
        .map((d) => `${d.label}: ${d.weight} kg, ${d.bodyFat}%`)
        .join("; ")}. Target weight ${target} kg.`}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="4 4" vertical={false} stroke={grid} />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: tick }} />
          <YAxis yAxisId="kg" domain={weightDomain} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: tick }} />
          <YAxis yAxisId="fat" orientation="right" domain={fatDomain} hide />
          <Tooltip
            contentStyle={
              isDark
                ? { backgroundColor: "#0f172a", border: "1px solid #334155", color: "#f1f5f9" }
                : undefined
            }
            formatter={(value, name) => (name === "Weight" ? [`${value} kg`, name] : [`${value}%`, name])}
          />
          <ReferenceLine
            yAxisId="kg"
            y={target}
            stroke="#0ea5e9"
            strokeDasharray="6 6"
            label={{ value: `TARGET ${target} KG`, position: "insideBottomLeft", fontSize: 10, fill: isDark ? "#7dd3fc" : "#0284c7", fontWeight: 700 }}
          />
          <Line
            yAxisId="kg"
            type="monotone"
            dataKey="weight"
            name="Weight"
            stroke={isDark ? "#38bdf8" : "#0284c7"}
            strokeWidth={3.5}
            dot={{ r: 4, fill: isDark ? "#38bdf8" : "#0284c7" }}
          />
          <Line
            yAxisId="fat"
            type="monotone"
            dataKey="bodyFat"
            name="Body Fat"
            stroke={isDark ? "#7dd3fc" : "#38bdf8"}
            strokeWidth={2.5}
            dot={{ r: 3, fill: isDark ? "#7dd3fc" : "#38bdf8" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}