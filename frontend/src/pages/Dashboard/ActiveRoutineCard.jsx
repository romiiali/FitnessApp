import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Icon from "../../components/ui/Icon";
import { activeRoutine, dashboardRoutine as routine } from "../../data/programs";
import RoutineExerciseItem from "./RoutineExerciseItem";

export default function ActiveRoutineCard() {
  const routineLink = `/exercises/${activeRoutine.id}`;

  return (
    <Card as="section" padding="lg">
      <div className="flex flex-col justify-between gap-4 border-b border-sky-100 pb-5 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge>Active Program</Badge>
            <span className="text-xs font-medium text-slate-600">Curated by {routine.curatedBy}</span>
          </div>
          <h2 className="font-headline text-xl font-extrabold text-slate-900 sm:text-2xl">{routine.title}</h2>
        </div>
        <Badge tone="slate">Est. {routine.duration} mins</Badge>
      </div>

      <ul className="space-y-3 pt-5">
        {routine.items.map((item, i) => (
          <RoutineExerciseItem key={item.name} item={item} index={i} to={routineLink} />
        ))}
      </ul>

      <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-sky-100 pt-5 sm:flex-row">
        <span className="flex items-center gap-2 text-xs text-slate-600">
          <Icon name="history" className="text-sm text-sky-500" />
          Last completed {routine.lastCompleted}
        </span>
        <Button size="lg" icon="play_arrow" to={routineLink}>Resume Workout</Button>
      </div>
    </Card>
  );
}
