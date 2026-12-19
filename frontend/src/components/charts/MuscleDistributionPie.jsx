import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

// data: [{ name, value, color }]
export default function MuscleDistributionPie({ data, height = 220 }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const percent = (v) => Math.round((v / total) * 100);

  return (
    <div>
      <div
        className="relative"
        style={{ height }}
        role="img"
        aria-label={`Doughnut chart: ${data.map((d) => `${d.name} ${percent(d.value)}%`).join(", ")}`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius="60%" outerRadius="90%" paddingAngle={2} stroke="none">
              {data.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
            <Tooltip formatter={(v) => `${percent(v)}%`} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-headline text-2xl font-extrabold text-slate-900 dark:text-white">{data.length}</span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">Muscle groups</span>
        </div>
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-2 text-xs">
        {data.map((d) => (
          <li key={d.name} className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: d.color }} />
              {d.name}
            </span>
            <span className="font-bold text-slate-900 dark:text-white">{percent(d.value)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
