import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { listRoutines, deleteRoutine } from "../../services/routineService";
import { listWorkoutLogs, deleteWorkoutLog } from "../../services/workoutLogService";
import { exportJson, exportWorkoutsCsv } from "../../utils/exportFile";
import { optimistic } from "../../utils/optimistic";
import PageContainer from "../../components/layout/PageContainer";
import Skeleton from "../../components/ui/Skeleton";
import ErrorState from "../../components/ui/ErrorState";
import EmptyState from "../../components/ui/EmptyState";
import ConfirmDialog from "../../components/ui/ConfirmDialog";

export default function RoutinesListPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [toDelete, setToDelete] = useState(null);
  const [logToDelete, setLogToDelete] = useState(null);

  const { data, loading, error, refetch, setData } = useFetch(
    (signal) => listRoutines(user.id, { signal }),
    [user.id]
  );

  const logs = useFetch((signal) => listWorkoutLogs(user.id, { signal }), [user.id]);

  const failed = (err) => showToast(`Not deleted: ${err.message}`, "error");

  // Optimistic deletes: the card leaves the list at once and comes back if the server fails.
  const handleDelete = () => {
    const routine = toDelete;
    setToDelete(null);
    optimistic({
      previous: data,
      next: data.filter((r) => r.id !== routine.id),
      setData,
      request: () => deleteRoutine(routine.id),
      onSuccess: () => showToast("Routine deleted", "success"),
      onError: failed,
    });
  };

  const handleDeleteLog = () => {
    const log = logToDelete;
    setLogToDelete(null);
    optimistic({
      previous: logs.data,
      next: logs.data.filter((l) => l.id !== log.id),
      setData: logs.setData,
      request: () => deleteWorkoutLog(log.id),
      onSuccess: () => showToast("Workout deleted", "success"),
      onError: failed,
    });
  };

  return (
    <PageContainer className="space-y-10">
      <section className="space-y-6">
        <div className="flex items-center justify-between gap-3">
          <h1 className="font-headline text-2xl font-extrabold text-slate-900 dark:text-white">
            My routines
          </h1>
          <button
            type="button"
            onClick={() => navigate("/routine-builder/new")}
            className="min-h-[44px] rounded-xl bg-sky-700 px-5 text-xs font-bold text-white hover:bg-sky-800"
          >
            New routine
          </button>
        </div>

        {loading && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Skeleton shape="card" />
            <Skeleton shape="card" />
          </div>
        )}

        {error && <ErrorState message={error.message} onRetry={refetch} />}

        {!loading && !error && data?.length === 0 && (
          <EmptyState
            icon="fitness_center"
            message="You have no routines yet."
            actionLabel="Create your first routine"
            onAction={() => navigate("/routine-builder/new")}
          />
        )}

        {!loading && !error && data?.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2">
            {data.map((routine) => (
              <div
                key={routine.id}
                className="rounded-2xl border border-sky-200/70 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900"
              >
                <h2 className="font-bold text-slate-900 dark:text-white">{routine.title}</h2>
                <p className="mt-1 text-xs text-slate-500">
                  {routine.category} · {routine.rows.length} movements
                </p>
                <div className="mt-4 flex gap-2">
                  <Link
                    to={`/routine-builder/${routine.id}`}
                    className="flex min-h-[44px] items-center rounded-xl bg-sky-700 px-4 text-xs font-bold text-white hover:bg-sky-800"
                  >
                    Open
                  </Link>
                  <button
                    type="button"
                    onClick={() => setToDelete(routine)}
                    className="min-h-[44px] rounded-xl border border-red-200 px-4 text-xs font-bold text-red-700 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-headline text-xl font-extrabold text-slate-900 dark:text-white">
            Workout history
          </h2>
          {logs.data?.length > 0 && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => exportWorkoutsCsv("fit99-workouts.csv", logs.data)}
                className="min-h-[44px] rounded-xl border border-sky-200 px-4 text-xs font-bold text-sky-700 hover:bg-sky-50"
              >
                Export CSV
              </button>
              <button
                type="button"
                onClick={() => exportJson("fit99-workouts.json", logs.data)}
                className="min-h-[44px] rounded-xl border border-sky-200 px-4 text-xs font-bold text-sky-700 hover:bg-sky-50"
              >
                Export JSON
              </button>
            </div>
          )}
        </div>

        {logs.loading && <Skeleton shape="card" />}

        {logs.error && <ErrorState message={logs.error.message} onRetry={logs.refetch} />}

        {!logs.loading && !logs.error && logs.data?.length === 0 && (
          <EmptyState icon="history" message="No finished workouts yet. Log one and press Finish workout." />
        )}

        {!logs.loading && !logs.error && logs.data?.length > 0 && (
          <ul className="space-y-3">
            {[...logs.data].reverse().map((log) => (
              <li
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-200/70 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900"
              >
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{log.routineTitle}</p>
                  <p className="text-xs text-slate-500">
                    {log.date} · {log.durationMin} min · {log.sets.length} sets · {log.calories} kcal (estimated)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLogToDelete(log)}
                  className="min-h-[44px] rounded-xl border border-red-200 px-4 text-xs font-bold text-red-700 hover:bg-red-50"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete routine?"
        message={`"${toDelete?.title}" will be deleted for good.`}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />

      <ConfirmDialog
        open={Boolean(logToDelete)}
        title="Delete workout?"
        message={`The workout "${logToDelete?.routineTitle}" from ${logToDelete?.date} will be deleted for good.`}
        onConfirm={handleDeleteLog}
        onCancel={() => setLogToDelete(null)}
      />
    </PageContainer>
  );
}