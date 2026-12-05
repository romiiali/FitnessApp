import { useState } from "react";
import { useParams } from "react-router-dom";
import PageContainer from "../../components/layout/PageContainer";
import PageHeader from "../../components/layout/PageHeader";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import EmptyState from "../../components/ui/EmptyState";
import Toast from "../../components/ui/Toast";
import { getExerciseById } from "../../data/exercises";
import { activeRoutine, programs } from "../../data/programs";
import usePageTitle from "../../hooks/usePageTitle";
import useToast from "../../hooks/useToast";
import AddToRoutineModal from "./AddToRoutineModal";
import ExerciseSequenceCard from "./ExerciseSequenceCard";
import HistoryPanel from "./HistoryPanel";
import InstructionSteps from "./InstructionSteps";
import MediaPreview from "./MediaPreview";
import RoutineHeader from "./RoutineHeader";
import SafetyTips from "./SafetyTips";

// /exercises/:id shows a program's routine or a single exercise, depending on the id
export default function ExerciseDetailPage() {
  const { id } = useParams();
  const exercise = getExerciseById(id);
  const program = programs.find((p) => p.id === id);
  usePageTitle(exercise?.name || program?.title || "Not found");

  if (exercise) return <ExerciseView exercise={exercise} />;
  if (program) return <RoutineView routine={id === activeRoutine.id ? activeRoutine : program} />;
  return (
    <PageContainer>
      <EmptyState icon="search_off" message="We couldn't find that exercise or program." />
    </PageContainer>
  );
}

function RoutineView({ routine }) {
  return (
    <PageContainer className="space-y-8">
      <RoutineHeader routine={routine} />
      {routine.sequence ? (
        <ol className="space-y-4" aria-label="Exercise sequence">
          {routine.sequence.map((step, i) => (
            <ExerciseSequenceCard key={step.exerciseId} step={step} index={i} />
          ))}
        </ol>
      ) : (
        <EmptyState icon="event_note" message="The full sequence for this program is coming soon." />
      )}
    </PageContainer>
  );
}

function ExerciseView({ exercise }) {
  const [modalOpen, setModalOpen] = useState(false);
  const { message, showToast } = useToast();
  const d = exercise.defaults;

  return (
    <PageContainer className="space-y-8">
      <PageHeader
        breadcrumbs={[{ label: "Workouts", to: "/exercises" }, { label: exercise.name }]}
        eyebrow={exercise.muscleGroup}
        icon="fitness_center"
        title={exercise.name}
        subtitle={exercise.cue}
        actions={<Button size="lg" icon="playlist_add" onClick={() => setModalOpen(true)}>Add to Routine</Button>}
      >
        <div className="flex flex-wrap gap-2">
          <Badge>{exercise.target}</Badge>
          <Badge tone="slate">{exercise.equipmentDetail}</Badge>
          <Badge tone="violet">{exercise.difficulty}</Badge>
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <MediaPreview exercise={exercise} />
          <InstructionSteps steps={exercise.steps} />
          <SafetyTips tips={exercise.safetyTips} />
        </div>
        <div className="space-y-8 lg:col-span-4">
          <Card as="section" aria-labelledby="prescription-title">
            <h2 id="prescription-title" className="font-headline text-lg font-bold text-slate-900">Prescription</h2>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              {[["Sets", d.sets], ["Reps", d.reps], ["Load", d.load], ["RPE", d.rpe], ["Rest", `${d.rest}s`], ["Tempo", exercise.tempo]].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-sky-50 p-3">
                  <dt className="text-[10px] font-bold uppercase text-slate-500">{k}</dt>
                  <dd className="font-bold text-slate-900">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>
          <HistoryPanel exercise={exercise} />
        </div>
      </div>

      <AddToRoutineModal open={modalOpen} onClose={() => setModalOpen(false)} exercise={exercise} onAdded={showToast} />
      <Toast message={message} />
    </PageContainer>
  );
}
