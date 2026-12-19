// options: strings or { value, label }. value: a string, or an array when multiple
export default function FilterChips({ options, value, onChange, multiple = false, label, className = "" }) {
  const items = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));
  const isActive = (v) => (multiple ? value.includes(v) : value === v);

  const toggle = (v) => {
    if (!multiple) return onChange(v);
    onChange(isActive(v) ? value.filter((x) => x !== v) : [...value, v]);
  };

  return (
    <div role="group" aria-label={label} className={`flex items-center gap-2 overflow-x-auto pb-1 ${className}`}>
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          aria-pressed={isActive(item.value)}
          onClick={() => toggle(item.value)}
          className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition ${
            isActive(item.value)
              ? "bg-sky-700 text-white shadow-sm"
              : "border border-sky-200 bg-white text-slate-600 hover:text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-white"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
