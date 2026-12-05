import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

// data: [{ day, [dataKey]: number, focus, today? }], colors maps focus -> colour
export default function WeeklyBarChart({ data, dataKey, unit = "", colors = {}, height = 256 }) {
  const rows = data.map((d) => ({ ...d, label: d.today ? "Today" : d.day }));

  return (
    <div
      style={{ height }}
      role="img"
      aria-label={`Bar chart per day: ${rows.map((d) => `${d.label} ${d[dataKey]} ${unit}`).join(", ")}`}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows} margin={{ top: 8, right: 4, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e0f2fe" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#475569" }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#64748b" }} />
          <Tooltip cursor={{ fill: "#f0f9ff" }} formatter={(v) => [`${v} ${unit}`, "Total"]} />
          <Bar dataKey={dataKey} radius={[8, 8, 0, 0]} maxBarSize={48}>
            {rows.map((d) => (
              <Cell
                key={d.day}
                fill={colors[d.focus] || "#0ea5e9"}
                stroke={d.today ? "#0369a1" : "none"}
                strokeWidth={d.today ? 2 : 0}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
