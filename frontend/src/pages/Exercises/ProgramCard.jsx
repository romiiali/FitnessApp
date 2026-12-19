import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Icon from "../../components/ui/Icon";

export default function ProgramCard({ program }) {
  return (
    <Card as="article" padding="none" className="flex flex-col overflow-hidden transition hover:shadow-md">
      <div
        className="relative h-48 bg-cover bg-center"
        style={{ backgroundImage: `url(${program.image}), linear-gradient(135deg, #0369a1, #0f172a)` }}
      >
        <div className="absolute left-4 top-4 flex gap-2">
          <Badge>{program.category}</Badge>
          <Badge tone="slate">{program.level}</Badge>
        </div>
        {program.kcal && (
          <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-sky-700">
            <Icon name="local_fire_department" className="text-xs" />
            {program.kcal} kcal
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
          <Icon name="person" className="text-sm text-sky-700 dark:text-ice" />
          {program.coach} · {program.duration} min
        </p>
        <h3 className="font-headline text-xl font-bold text-slate-900 dark:text-white">{program.title}</h3>
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">{program.description}</p>
        {program.focus && (
          <div className="grid grid-cols-2 gap-2 rounded-xl border border-sky-100 bg-sky-50/70 p-3 text-xs dark:border-slate-700 dark:bg-slate-800/70">
            <div>
              <span className="block text-[11px] text-slate-500 dark:text-slate-400">Exercises</span>
              <span className="font-bold text-slate-800 dark:text-slate-100">{program.exerciseCount} {program.unit}</span>
            </div>
            <div>
              <span className="block text-[11px] text-slate-500 dark:text-slate-400">Target Focus</span>
              <span className="block truncate font-bold text-sky-700 dark:text-ice">{program.focus}</span>
            </div>
          </div>
        )}
        <Button to={`/programs/${program.id}`} icon="arrow_forward" className="mt-auto w-full py-3 uppercase tracking-wider">
          {program.cta}
        </Button>
      </div>
    </Card>
  );
}
