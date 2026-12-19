import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import EmptyState from "../../components/ui/EmptyState";
import Icon from "../../components/ui/Icon";
import { formatISODate } from "../../utils/date";
import { plannedMinutes } from "../../utils/calc";
import RoutineExerciseItem from "./RoutineExerciseItem";

const PREVIEW_ROWS = 3;

// The member's first routine with its first rows. routine is undefined for a new member.
export default function ActiveRoutineCard({ routine, logs }) {
  if (!routine) {
    return (
      <Card as="section" padding="lg" aria-labelledby="routine-title">
        <h2 id="routine-title" className="font-headline text-xl font-extrabold text-slate-900 dark:text-white">Your routine</h2>
        <EmptyState icon="format_list_numbered" message="You have no routine yet. Build one, or start from a curated program." />
        <div className="flex flex-wrap justify-center gap-3">
          <Button icon="add_circle" to="/routine-builder/new">Build a routine</Button>
          <Button variant="secondary" icon="explore" to="/exercises">Browse programs</Button>
        </div>
      </Card>
    );
  }

  const rows = routine.rows || [];
  const link = `/routine-builder/${routine.id}`;
  const lastLog = [...logs].reverse().find((log) => log.routineTitle === routine.title);

  return (
    <Card as="section" padding="lg" aria-labelledby="routine-title">
      <div className="flex flex-col justify-between gap-4 border-b border-sky-100 pb-5 dark:border-slate-700 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge>Active Routine</Badge>
            {routine.coach && <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{routine.coach}</span>}
          </div>
          <h2 id="routine-title" className="font-headline text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">{routine.title}</h2>
        </div>
        <Badge tone="slate">Est. {plannedMinutes(rows)} mins</Badge>
      </div>

      {rows.length === 0 ? (
        <EmptyState icon="playlist_add" message="This routine has no exercises yet." />
      ) : (
        <ul className="space-y-3 pt-5">
          {rows.slice(0, PREVIEW_ROWS).map((row, i) => (
            <RoutineExerciseItem
              key={row.rowId}
              index={i}
              to={link}
              item={{
                name: row.name,
                detail: `Target RPE: ${row.rpe} • ${row.rest}s rest`,
                scheme: `${row.sets} Sets × ${row.reps} Reps`,
                load: `${row.load} kg`,
              }}
            />
          ))}
        </ul>
      )}

      <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-sky-100 pt-5 dark:border-slate-700 sm:flex-row">
        <span className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
          <Icon name="history" className="text-sm text-sky-500" />
          {lastLog ? `Last completed ${formatISODate(lastLog.date)}` : "Not completed yet"}
          {rows.length > PREVIEW_ROWS && ` · ${rows.length - PREVIEW_ROWS} more exercises`}
        </span>
        <Button size="lg" icon="play_arrow" to={link}>Open Routine</Button>
      </div>
    </Card>
  );
}
