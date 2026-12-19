export default function SegmentedControl({
  options,
  value,
  onChange,
  label,
  suffix = "",
  className = "",
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`grid gap-2 ${className}`}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map((option) => {
        const active = option === value;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option)}
            className={`min-h-[44px] rounded-xl py-2.5 text-xs font-bold transition ${
              active
                ? "bg-sky-700 text-white shadow-sm"
                : "border border-sky-200 bg-white text-slate-700 hover:border-sky-400 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-400"
            }`}
          >
            {option}
            {suffix}
          </button>
        );
      })}
    </div>
  );
}