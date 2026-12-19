import Card from "../../components/ui/Card";
import Skeleton from "../../components/ui/Skeleton";
import { useAuth } from "../../context/AuthContext";
import useFetch from "../../hooks/useFetch";
import { listWorkoutLogs } from "../../services/workoutLogService";
import { formatISODate } from "../../utils/date";
import { exerciseHistory } from "../../utils/stats";

export default function HistoryPanel({ exercise }) {
  const { user } = useAuth();
  const { data: logs, loading, error } = useFetch(
    (signal) => listWorkoutLogs(user.id, { signal }),
    [user.id]
  );
  const history = logs ? exerciseHistory(logs, exercise.id) : null;

  const rows = history && [
    { label: "Last performed", value: history.lastDate ? formatISODate(history.lastDate) : "Not logged yet" },
    { label: "Last load", value: history.lastLoad != null ? `${history.lastLoad} kg` : "—" },
    { label: "Best set", value: history.best ? `${history.best.load} kg × ${history.best.reps}` : "—" },
    { label: "Sessions", value: history.sessions },
  ];

  return (
    <Card as="section" aria-labelledby="history-title" aria-busy={loading}>
      <h2 id="history-title" className="font-headline text-lg font-bold text-slate-900 dark:text-white">Your history</h2>
      {error ? (
        <p className="mt-4 text-sm text-rose-700 dark:text-rose-400">{error.message}</p>
      ) : loading ? (
        <div className="mt-4 space-y-3">
          {[0, 1, 2].map((i) => <Skeleton key={i} />)}
        </div>
      ) : (
        <dl className="mt-4 divide-y divide-sky-100 text-sm dark:divide-slate-700">
          {rows.map((r) => (
            <div key={r.label} className="flex justify-between py-2.5">
              <dt className="text-slate-600 dark:text-slate-300">{r.label}</dt>
              <dd className="font-bold text-slate-900 dark:text-white">{r.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </Card>
  );
}
