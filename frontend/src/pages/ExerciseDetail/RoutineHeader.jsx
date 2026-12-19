import PageHeader from "../../components/layout/PageHeader";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";

export default function RoutineHeader({ routine }) {
  return (
    <PageHeader
      breadcrumbs={[{ label: "Workouts", to: "/exercises" }, { label: routine.title }]}
      eyebrow={routine.week || routine.category}
      icon="fitness_center"
      title={routine.routineTitle || routine.title}
      subtitle={`${routine.coach} · ${routine.duration} min${routine.kcal ? ` · ${routine.kcal} kcal` : ""}`}
      actions={<Button size="lg" icon="play_arrow" to="/routine-builder">Start Workout</Button>}
    >
      <div className="flex flex-wrap gap-2">
        {routine.focus && <Badge>{routine.focus}</Badge>}
        {routine.intensity && <Badge tone="violet">{routine.intensity}</Badge>}
        {routine.totalRest && <Badge tone="slate" icon="timer">Rest {routine.totalRest}</Badge>}
        {routine.lastPerformed && <Badge tone="emerald" icon="history">{routine.lastPerformed}</Badge>}
      </div>
    </PageHeader>
  );
}
