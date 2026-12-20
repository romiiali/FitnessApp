import { memo } from "react";
import EmptyState from "../../components/ui/EmptyState";
import Skeleton from "../../components/ui/Skeleton";
import ExerciseCard from "./ExerciseCard";

const GRID = "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3";

export function ExerciseGridSkeleton({ count = 6 }) {
  return (
    <div className={GRID}>
      {Array.from({ length: count }, (_, i) => (
        <Skeleton key={i} shape="card" className="h-72" />
      ))}
    </div>
  );
}

function ExerciseGrid({ exercises, isOwn, onQuickAdd }) {
  if (exercises.length === 0) {
    return <EmptyState icon="search_off" message="No exercises match your search. Try clearing a filter." />;
  }
  return (
    <ul className={GRID} aria-label="Exercises">
      {exercises.map((exercise) => (
        <li key={exercise.id} className="flex">
          <ExerciseCard exercise={exercise} isOwn={isOwn(exercise)} onQuickAdd={onQuickAdd} className="w-full" />
        </li>
      ))}
    </ul>
  );
}

// memo: skip re-rendering when exercises, isOwn and onQuickAdd are the same as last time.
export default memo(ExerciseGrid);
