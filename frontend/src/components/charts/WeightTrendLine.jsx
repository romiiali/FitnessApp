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

// data: [{ label, weight, bodyFat }]
export default function WeightTrendLine({ data, target, height = 256 }) {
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
          <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e0f2fe" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#475569" }} />
          <YAxis
            yAxisId="kg"
            domain={[70, 90]}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "#64748b" }}
          />
          <YAxis yAxisId="fat" orientation="right" domain={[10, 30]} hide />
          <Tooltip
            formatter={(value, name) => (name === "Weight" ? [`${value} kg`, name] : [`${value}%`, name])}
          />
          <ReferenceLine
            yAxisId="kg"
            y={target}
            stroke="#0ea5e9"
            strokeDasharray="6 6"
            label={{ value: `TARGET ${target} KG`, position: "insideBottomLeft", fontSize: 10, fill: "#0284c7", fontWeight: 700 }}
          />
          <Line
            yAxisId="kg"
            type="monotone"
            dataKey="weight"
            name="Weight"
            stroke="#0284c7"
            strokeWidth={3.5}
            dot={{ r: 4, fill: "#0284c7" }}
          />
          <Line
            yAxisId="fat"
            type="monotone"
            dataKey="bodyFat"
            name="Body Fat"
            stroke="#38bdf8"
            strokeWidth={2.5}
            dot={{ r: 3, fill: "#38bdf8" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}