import FilterChips from "../../components/ui/FilterChips";
import { difficulties, equipmentList, muscleGroups } from "../../data/exercises";

export const SORT_OPTIONS = [
  { value: "name", label: "Name (A–Z)" },
  { value: "difficulty", label: "Difficulty (easy first)" },
];

function Select({ id, label, allLabel, value, options, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">{label}</label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-sky-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-sky-800"
      >
        {allLabel && <option value="">{allLabel}</option>}
        {options.map((o) => {
          const option = typeof o === "string" ? { value: o, label: o } : o;
          return <option key={option.value} value={option.value}>{option.label}</option>;
        })}
      </select>
    </div>
  );
}

export default function ExerciseFilters({ filters, onChange, sort, onSortChange }) {
  const set = (key) => (value) => onChange({ ...filters, [key]: value });

  return (
    <div className="flex flex-col gap-4">
      <FilterChips
        label="Muscle group"
        options={[{ value: "", label: "All muscles" }, ...muscleGroups]}
        value={filters.muscleGroup}
        onChange={set("muscleGroup")}
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:w-[36rem]">
        <Select id="filter-equipment" label="Equipment" allLabel="All equipment" value={filters.equipment} options={equipmentList} onChange={set("equipment")} />
        <Select id="filter-difficulty" label="Difficulty" allLabel="All levels" value={filters.difficulty} options={difficulties} onChange={set("difficulty")} />
        <Select id="sort-exercises" label="Sort by" value={sort} options={SORT_OPTIONS} onChange={onSortChange} />
      </div>
    </div>
  );
}
