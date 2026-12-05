import SegmentedControl from "../../components/ui/SegmentedControl";
import MuscleChipsInput from "./MuscleChipsInput";
import { categoryOptions, coachOptions, restPresets } from "../../data/routine";

const fieldClass =
  "w-full rounded-xl border border-sky-200 bg-sky-50/50 py-2.5 pl-3.5 pr-9 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500";

export default function RoutineMetaForm({ meta, onChange, validation }) {
  return (
    <section className="space-y-5 rounded-2xl border border-sky-200/70 bg-white/85 p-5 shadow-sm backdrop-blur-xl sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-700 text-xs font-bold text-white">01</div>
          <div>
            <h2 className="font-headline text-sm font-bold uppercase tracking-wider text-sky-700">
              Routine Metadata &amp; Configuration
            </h2>
            <p className="text-xs text-slate-500">Define the core target parameters for this session profile</p>
          </div>
        </div>
        <span className="rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-sky-700">
          Glacier Protocol
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-12">
        <div className="xl:col-span-4">
          <label htmlFor="routine-title" className="mb-1 block text-xs font-semibold text-slate-600">
            Routine Title
          </label>
          <input
            id="routine-title"
            type="text"
            value={meta.title}
            onChange={(e) => onChange({ title: e.target.value })}
            className={fieldClass}
          />
        </div>

        <div className="xl:col-span-2">
          <label htmlFor="category" className="mb-1 block text-xs font-semibold text-slate-600">
            Target Category
          </label>
          <select
            id="category"
            value={meta.category}
            onChange={(e) => onChange({ category: e.target.value })}
            className={fieldClass}
          >
            {categoryOptions.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="xl:col-span-3">
          <label htmlFor="coach" className="mb-1 block text-xs font-semibold text-slate-600">
            Assigned Coach
          </label>
          <select
            id="coach"
            value={meta.coach}
            onChange={(e) => onChange({ coach: e.target.value })}
            className={fieldClass}
          >
            {coachOptions.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2 xl:col-span-3">
          <span className="mb-1 block text-xs font-semibold text-slate-600">Default Rest Interval</span>
          <SegmentedControl
            options={restPresets}
            value={meta.defaultRest}
            onChange={(v) => onChange({ defaultRest: v })}
            label="Default rest interval"
            suffix="s"
          />
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 border-t border-sky-100 pt-4 lg:flex-row lg:items-center">
        <MuscleChipsInput muscles={meta.muscles} onChange={(muscles) => onChange({ muscles })} />
        <span className="flex items-center gap-1 text-xs text-slate-500">
          <span aria-hidden="true" className="material-symbols-outlined text-base text-emerald-600">verified</span>
          AI Biomechanical Validation: <strong className="text-slate-700">{validation}</strong>
        </span>
      </div>
    </section>
  );
}