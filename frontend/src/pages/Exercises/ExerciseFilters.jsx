import FilterChips from "../../components/ui/FilterChips";
import { difficulties, equipmentList, muscleGroups } from "../../data/exercises";

function Select({ id, label, allLabel, value, options, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-sky-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-sky-500"
      >
        <option value="">{allLabel}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

export default function ExerciseFilters({ filters, onChange }) {
  const set = (key) => (value) => onChange({ ...filters, [key]: value });

  return (
    <div className="flex flex-col gap-4">
      <FilterChips
        label="Muscle group"
        options={[{ value: "", label: "All muscles" }, ...muscleGroups]}
        value={filters.muscleGroup}
        onChange={set("muscleGroup")}
      />
      <div className="grid grid-cols-2 gap-3 sm:w-96">
        <Select id="filter-equipment" label="Equipment" allLabel="All equipment" value={filters.equipment} options={equipmentList} onChange={set("equipment")} />
        <Select id="filter-difficulty" label="Difficulty" allLabel="All levels" value={filters.difficulty} options={difficulties} onChange={set("difficulty")} />
      </div>
    </div>
  );
}
