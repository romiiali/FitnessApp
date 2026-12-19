import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageContainer from "../../components/layout/PageContainer";
import PageHeader from "../../components/layout/PageHeader";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import ErrorState from "../../components/ui/ErrorState";
import Skeleton from "../../components/ui/Skeleton";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import useFetch from "../../hooks/useFetch";
import usePageTitle from "../../hooks/usePageTitle";
import { deleteExercise, getExercise, isOwnExercise } from "../../services/exerciseService";
import AddToRoutineModal from "./AddToRoutineModal";
import HistoryPanel from "./HistoryPanel";
import InstructionSteps from "./InstructionSteps";
import MediaPreview from "./MediaPreview";
import NotFoundCard from "./NotFoundCard";
import SafetyTips from "./SafetyTips";

export default function ExerciseDetailPage() {
  const { id } = useParams();
  const { data: exercise, loading, error, refetch } = useFetch((signal) => getExercise(id, { signal }), [id]);
  usePageTitle(exercise?.name || (error?.status === 404 ? "Exercise not found" : "Exercise"));

  if (loading) return <DetailSkeleton />;
  if (error?.status === 404) {
    return <NotFoundCard message="We couldn't find that exercise. It may have been deleted." />;
  }
  if (error) {
    return (
      <PageContainer>
        <ErrorState message={error.message} onRetry={refetch} />
      </PageContainer>
    );
  }
  return <ExerciseView exercise={exercise} />;
}

export function DetailSkeleton() {
  return (
    <PageContainer className="space-y-8">
      <Skeleton shape="card" className="h-44" />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <Skeleton shape="card" className="h-80 lg:col-span-8" />
        <Skeleton shape="card" className="h-80 lg:col-span-4" />
      </div>
    </PageContainer>
  );
}

function ExerciseView({ exercise }) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const own = isOwnExercise(exercise, user);
  const d = exercise.defaults || {};

  const remove = async () => {
    setDeleting(true);
    try {
      await deleteExercise(exercise.id);
      showToast(`${exercise.name} deleted`, "success");
      navigate("/exercises");
    } catch (err) {
      showToast(err.message, "error");
      setDeleting(false);
      setConfirmOpen(false);
    }
  };

  const prescription = [
    ["Sets", d.sets],
    ["Reps", d.reps],
    ["Load", d.load ? `${d.load} kg` : "—"],
    ["RPE", d.rpe || "—"],
    ["Rest", d.rest ? `${d.rest}s` : "—"],
    ["Tempo", exercise.tempo || "—"],
  ];

  return (
    <PageContainer className="space-y-8">
      <PageHeader
        breadcrumbs={[{ label: "Workouts", to: "/exercises" }, { label: exercise.name }]}
        eyebrow={exercise.muscleGroup}
        icon="fitness_center"
        title={exercise.name}
        subtitle={exercise.cue}
        actions={
          <>
            {own && (
              <>
                <Button variant="secondary" icon="edit" to={`/exercises/${exercise.id}/edit`}>Edit</Button>
                <Button variant="danger" icon="delete" onClick={() => setConfirmOpen(true)}>Delete</Button>
              </>
            )}
            <Button size="lg" icon="playlist_add" onClick={() => setModalOpen(true)}>Add to Routine</Button>
          </>
        }
      >
        <div className="flex flex-wrap gap-2">
          {exercise.target && <Badge>{exercise.target}</Badge>}
          <Badge tone="slate">{exercise.equipmentDetail || exercise.equipment}</Badge>
          <Badge tone="violet">{exercise.difficulty}</Badge>
          {own && <Badge tone="amber">Created by you</Badge>}
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <MediaPreview exercise={exercise} />
          {exercise.steps?.length > 0 && <InstructionSteps steps={exercise.steps} />}
          {exercise.safetyTips?.length > 0 && <SafetyTips tips={exercise.safetyTips} />}
        </div>
        <div className="space-y-8 lg:col-span-4">
          <Card as="section" aria-labelledby="prescription-title">
            <h2 id="prescription-title" className="font-headline text-lg font-bold text-slate-900 dark:text-white">Prescription</h2>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              {prescription.map(([k, v]) => (
                <div key={k} className="rounded-xl bg-sky-50 p-3 dark:bg-slate-800">
                  <dt className="text-[10px] font-bold uppercase text-slate-600 dark:text-slate-400">{k}</dt>
                  <dd className="font-bold text-slate-900 dark:text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>
          <HistoryPanel exercise={exercise} />
        </div>
      </div>

      {modalOpen && <AddToRoutineModal open onClose={() => setModalOpen(false)} exercise={exercise} />}
      <ConfirmDialog
        open={confirmOpen}
        title="Delete exercise?"
        message={`"${exercise.name}" will be removed from the library. Routines that already use it keep their rows.`}
        danger
        busy={deleting}
        onConfirm={remove}
        onCancel={() => setConfirmOpen(false)}
      />
    </PageContainer>
  );
}
