import Icon from "../../components/ui/Icon";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full">
      <label htmlFor="exercise-search" className="sr-only">Search exercises</label>
      <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-[20px] text-slate-500 dark:text-slate-400" />
      <input
        id="exercise-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name or target muscle..."
        className="w-full rounded-xl border border-sky-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:ring-sky-800"
      />
    </div>
  );
}
