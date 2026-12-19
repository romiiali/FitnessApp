import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useTheme } from "../../context/ThemeContext";

// SVG colours cannot use Tailwind dark: classes, so they switch here.
const THEME = {
  light: { grid: "#e0f2fe", tick: "#475569", tickMuted: "#64748b", cursor: "#f0f9ff", today: "#0369a1", tooltipBg: "#ffffff", tooltipText: "#0f172a" },
  dark: { grid: "#1e293b", tick: "#cbd5e1", tickMuted: "#94a3b8", cursor: "#1e293b", today: "#e0f2fe", tooltipBg: "#0f172a", tooltipText: "#f1f5f9" },
};

// data: [{ day, [dataKey]: number, focus, today? }], colors maps focus -> colour
export default function WeeklyBarChart({ data, dataKey, unit = "", colors = {}, height = 256 }) {
  const { isDark } = useTheme();
  const t = THEME[isDark ? "dark" : "light"];
  const rows = data.map((d) => ({ ...d, label: d.today ? "Today" : d.day }));

  return (
    <div
      style={{ height }}
      role="img"
      aria-label={`Bar chart per day: ${rows.map((d) => `${d.label} ${d[dataKey]} ${unit}`).join(", ")}`}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows} margin={{ top: 8, right: 4, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="4 4" vertical={false} stroke={t.grid} />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: t.tick }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: t.tickMuted }} />
          <Tooltip
            cursor={{ fill: t.cursor }}
            contentStyle={{ backgroundColor: t.tooltipBg, borderColor: t.grid, color: t.tooltipText }}
            labelStyle={{ color: t.tooltipText }}
            formatter={(v) => [`${v} ${unit}`, "Total"]}
          />
          <Bar dataKey={dataKey} radius={[8, 8, 0, 0]} maxBarSize={48}>
            {rows.map((d) => (
              <Cell
                key={d.date || d.day}
                fill={colors[d.focus] || "#0ea5e9"}
                stroke={d.today ? t.today : "none"}
                strokeWidth={d.today ? 2 : 0}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
