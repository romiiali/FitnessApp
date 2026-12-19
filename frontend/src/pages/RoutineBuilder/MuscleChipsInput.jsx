import { useState } from "react";

export default function MuscleChipsInput({ muscles, onChange }) {
  const [adding, setAdding] = useState(false);
  const [text, setText] = useState("");

  const add = () => {
    const name = text.trim();
    if (name && !muscles.includes(name)) onChange([...muscles, name]);
    setText("");
    setAdding(false);
  };

  const remove = (name) => onChange(muscles.filter((m) => m !== name));

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        Target Muscle Groups:
      </span>

      {muscles.map((name) => (
        <span
          key={name}
          className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-100 py-1 pl-3 pr-1.5 text-xs font-semibold text-sky-800 dark:border-sky-800 dark:bg-sky-900/40 dark:text-sky-200"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
          {name}
          <button
            type="button"
            onClick={() => remove(name)}
            aria-label={`Remove ${name}`}
            className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-sky-200 dark:hover:bg-sky-800"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[14px]">close</span>
          </button>
        </span>
      ))}

      {adding ? (
        <input
          autoFocus
          aria-label="Muscle name"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={add}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
            if (e.key === "Escape") {
              setText("");
              setAdding(false);
            }
          }}
          placeholder="Muscle name, press Enter"
          className="w-44 rounded-full border border-sky-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
        />
      ) : (
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="min-h-[36px] rounded-full border border-dashed border-sky-300 bg-white px-3 py-1 text-xs font-semibold text-sky-700 hover:border-sky-400 hover:text-sky-900 dark:border-sky-700 dark:bg-slate-800 dark:text-ice dark:hover:text-white"
        >
          + Add Muscle
        </button>
      )}
    </div>
  );
}