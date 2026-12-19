import { Link } from "react-router-dom";
import Card from "../../components/ui/Card";
import Icon from "../../components/ui/Icon";
import ProgressBar from "../../components/ui/ProgressBar";
import { formatISODate } from "../../utils/date";

// "+0.5 kg" / "-0.8%" compared with the scan before; empty when there is none.
function change(current, before, unit) {
  if (before == null || current == null) return "";
  const diff = Math.round((current - before) * 10) / 10;
  return `${diff > 0 ? "+" : ""}${diff}${unit}`;
}

// metric: latest bodyMetrics record (or undefined), previous: the one before it
export default function InbodyCard({ metric, previous }) {
  const rows = metric
    ? [
        { label: "Body Weight", value: `${metric.weight} kg`, change: change(metric.weight, previous?.weight, " kg"), progress: (metric.weight / 150) * 100, color: "bg-sky-500" },
        { label: "Body Fat Percentage", value: `${metric.bodyFat}%`, change: change(metric.bodyFat, previous?.bodyFat, "%"), progress: (metric.bodyFat / 40) * 100, color: "bg-cyan-500" },
        { label: "Skeletal Muscle Mass", value: `${metric.muscleMass} kg`, change: change(metric.muscleMass, previous?.muscleMass, " kg"), progress: (metric.muscleMass / 60) * 100, color: "bg-indigo-500" },
      ].filter((row) => !row.value.startsWith("undefined"))
    : [];

  return (
    <Card as="section" aria-labelledby="inbody-title">
      <div className="flex items-center justify-between border-b border-sky-100 pb-4 dark:border-slate-700">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-ice">Latest Scan</span>
          <h2 id="inbody-title" className="font-headline text-lg font-bold text-slate-900 dark:text-white">Body Composition</h2>
        </div>
        {metric && <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300">{formatISODate(metric.date)}</span>}
      </div>

      {rows.length === 0 ? (
        <p className="pt-4 text-sm text-slate-600 dark:text-slate-300">No body measurements yet. Log your weight on the Profile page.</p>
      ) : (
        <div className="space-y-4 pt-4">
          {rows.map((row) => (
            <div key={row.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-600 dark:text-slate-300">{row.label}</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {row.value}
                  {row.change && <span className="ml-1 text-[11px] font-normal text-slate-500 dark:text-slate-400">({row.change})</span>}
                </span>
              </div>
              <ProgressBar value={Math.round(row.progress)} label={row.label} color={row.color} className="bg-slate-100 dark:bg-slate-700" />
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 border-t border-sky-100 pt-4 text-center dark:border-slate-700">
        <Link to="/profile" className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:underline dark:text-ice">
          View full breakdown
          <Icon name="arrow_forward" className="text-sm" />
        </Link>
      </div>
    </Card>
  );
}
