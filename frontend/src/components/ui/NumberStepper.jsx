export default function NumberStepper({
  value,
  onChange,
  step = 1,
  min = 0,
  label,
  unit,
  className = "",
}) {
  const change = (amount) => {
    const next = Math.max(min, Number(value) + amount);
    onChange(Math.round(next * 100) / 100); // avoids 0.1+0.2 style errors
  };

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <button
        type="button"
        onClick={() => change(-step)}
        aria-label={`Decrease ${label}`}
        className="h-11 w-11 shrink-0 rounded-xl border border-sky-200 bg-white text-xl font-extrabold text-slate-700 shadow-sm transition hover:bg-sky-100 active:scale-95 dark:border-night-line dark:bg-night-card dark:text-frost"
      >
        −
      </button>

      <div className="w-28 text-center sm:w-36">
        <input
          type="number"
          value={value}
          min={min}
          step={step}
          aria-label={label}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full border-0 bg-transparent p-0 text-center font-headline text-2xl font-extrabold text-slate-900 focus:outline-none focus:ring-0 dark:text-white sm:text-3xl"
        />
        {unit && (
          <span className="block text-[11px] font-semibold text-slate-600 dark:text-mist">
            {unit}
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={() => change(step)}
        aria-label={`Increase ${label}`}
        className="h-11 w-11 shrink-0 rounded-xl border border-sky-200 bg-white text-xl font-extrabold text-slate-700 shadow-sm transition hover:bg-sky-100 active:scale-95 dark:border-night-line dark:bg-night-card dark:text-frost"
      >
        +
      </button>
    </div>
  );
}