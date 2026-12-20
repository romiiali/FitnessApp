import { memo, useState } from "react";
import { Link } from "react-router-dom";
import Badge from "../../components/ui/Badge";
import Card from "../../components/ui/Card";
import Icon from "../../components/ui/Icon";

export const difficultyTones = { Beginner: "emerald", Intermediate: "sky", Advanced: "violet", "All Levels": "slate" };

function ExerciseCard({ exercise, isOwn, onQuickAdd, className = "" }) {
  // A missing or broken image falls back to an icon instead of a broken picture.
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = exercise.image && !imageFailed;

  return (
    <Card as="article" padding="none" className={`flex flex-col overflow-hidden transition hover:shadow-md ${className}`}>
      <div className="relative aspect-[4/3] bg-gradient-to-br from-sky-100 to-sky-200 dark:from-slate-800 dark:to-slate-700">
        {showImage ? (
          <img
            src={exercise.image}
            alt={`${exercise.name} demonstration`}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sky-400 dark:text-slate-500">
            <Icon name="fitness_center" className="text-5xl" />
          </div>
        )}
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge tone={difficultyTones[exercise.difficulty] || "slate"}>{exercise.difficulty}</Badge>
          {isOwn && <Badge tone="amber">Mine</Badge>}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-ice">{exercise.muscleGroup}</span>
        <h3 className="font-headline text-base font-bold text-slate-900 dark:text-white">{exercise.name}</h3>
        <p className="text-xs text-slate-600 dark:text-slate-300">{exercise.target}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{exercise.equipmentDetail || exercise.equipment}</p>

        <div className="mt-auto flex items-center gap-2 pt-4">
          <Link
            to={`/exercises/${exercise.id}`}
            className="flex-1 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2.5 text-center text-xs font-semibold text-sky-700 transition hover:bg-sky-100 dark:border-slate-600 dark:bg-slate-800 dark:text-ice dark:hover:bg-slate-700"
          >
            View<span className="sr-only"> {exercise.name}</span>
          </Link>
          <button
            type="button"
            onClick={() => onQuickAdd(exercise)}
            aria-label={`Add ${exercise.name} to a routine`}
            title="Add to routine"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-700 text-white transition hover:bg-sky-800"
          >
            <Icon name="playlist_add" className="text-[20px]" />
          </button>
        </div>
      </div>
    </Card>
  );
}

// memo: a card only re-renders when its own exercise (or isOwn / onQuickAdd) changes.
export default memo(ExerciseCard);
