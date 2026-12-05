export default function RpeSelector({ grades, value, onChange }) {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-1 text-xs font-bold uppercase tracking-wider text-slate-600">
        <span>Perceived Exertion (RPE Grade)</span>
        <span className="font-semibold normal-case text-sky-700">
          selected: {grades[value].label.toLowerCase()}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {grades.map((grade, i) => {
          const selected = i === value;
          const danger = grade.tone === "danger";
          const style = selected
            ? "border-2 border-sky-500 bg-sky-50/80 shadow-sm"
            : danger
            ? "border border-rose-200 bg-rose-50/40 hover:bg-rose-50"
            : "border border-sky-200 bg-white hover:bg-sky-50";

          return (
            <button
              key={grade.label}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(i)}
              className={`rounded-xl px-3.5 py-3 text-left transition ${style}`}
            >
              <div
                className={`flex items-center justify-between gap-1 text-xs font-extrabold ${
                  selected ? "text-sky-900" : danger ? "text-rose-800" : "text-slate-900"
                }`}
              >
                {grade.label}
                {selected && (
                  <span aria-hidden="true" className="material-symbols-outlined text-base text-sky-700">
                    check_circle
                  </span>
                )}
              </div>
              <div className={`text-[11px] ${danger && !selected ? "text-rose-600" : "text-slate-600"}`}>
                {grade.hint}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}