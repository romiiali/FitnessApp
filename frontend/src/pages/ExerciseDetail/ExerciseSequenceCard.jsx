import { Link } from "react-router-dom";
import Badge from "../../components/ui/Badge";
import Card from "../../components/ui/Card";
import { getExerciseById } from "../../data/exercises";

export default function ExerciseSequenceCard({ step, index }) {
  const exercise = getExerciseById(step.exerciseId);

  return (
    <Card as="li" padding="none" highlight={step.current} className="overflow-hidden">
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 font-bold text-sky-700">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700">{step.label}</span>
              {step.current && <Badge tone="emerald">Up next</Badge>}
            </div>
            <Link to={`/exercises/${step.exerciseId}`} className="font-headline text-base font-bold text-slate-900 hover:text-sky-700">
              {exercise?.name || step.exerciseId}
            </Link>
            <p className="text-xs text-slate-600">{step.note}</p>
          </div>
        </div>
        <dl className="grid grid-cols-4 gap-3 text-center text-xs">
          {[["Scheme", step.scheme], ["Load", step.load], ["Rest", `${step.rest}s`], ["Tempo", step.tempo]].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[10px] uppercase text-slate-500">{k}</dt>
              <dd className="font-bold text-slate-900">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Card>
  );
}
