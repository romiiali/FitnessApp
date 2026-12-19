import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { useAuth } from "../../context/AuthContext";
import { listRoutines, deleteRoutine } from "../../services/routineService";
import PageContainer from "../../components/layout/PageContainer";
import Skeleton from "../../components/ui/Skeleton";
import ErrorState from "../../components/ui/ErrorState";
import EmptyState from "../../components/ui/EmptyState";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import { useToast } from "../../context/ToastContext";
export default function RoutinesListPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [toDelete, setToDelete] = useState(null);
  const [busy, setBusy] = useState(false);

  const { data, loading, error, refetch } = useFetch(
    (signal) => listRoutines(user.id, { signal }),
    [user.id]
  );

  const handleDelete = async () => {
    setBusy(true);
    try {
      await deleteRoutine(toDelete.id);
      showToast("Routine deleted", "success");
      setToDelete(null);
      refetch();
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <PageContainer className="space-y-6">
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

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete routine?"
        message={`"${toDelete?.title}" will be deleted for good.`}
        busy={busy}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </PageContainer>
  );
}