import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { rpeClasses } from "../../utils/calc";

const inputBase =
  "h-9 rounded-lg border border-sky-200 bg-sky-50/60 px-1 text-center font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-700";

const iconButton =
  "flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-500 transition dark:text-slate-400";

export default function MatrixRow({
  row,
  index,
  isFirst,
  isLast,
  isActive,
  onChange,
  onMove,
  onDuplicate,
  onDelete,
  onSelect,
}) {
  const text = (field) => (e) => onChange(row.id, field, e.target.value);
  const num = (field) => (e) => onChange(row.id, field, Number(e.target.value));

  // Drag and drop (dnd-kit). Only the handle starts a drag, so the inputs still work normally.
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id: row.id });
  const dragStyle = { transform: CSS.Translate.toString(transform), transition };

  return (
    <tr
      ref={setNodeRef}
      style={dragStyle}
      className={`${isDragging ? "relative z-10 bg-white shadow-lg ring-2 ring-sky-400 dark:bg-slate-800" : ""} transition-colors hover:bg-sky-50/40 dark:hover:bg-slate-800/60 ${
        isActive ? "bg-sky-100/60 dark:bg-slate-800" : index % 2 ? "bg-sky-50/20 dark:bg-slate-900/40" : ""
      }`}
    >
      <td className="py-3.5 pl-4 pr-1 text-center">
        <div className="flex items-center justify-center gap-0.5 text-slate-500 dark:text-slate-400">
          <button
            type="button"
            ref={setActivatorNodeRef}
            {...attributes}
            {...listeners}
            aria-label={`Drag ${row.name} to reorder`}
            title="Drag to reorder"
            className="flex min-h-[44px] cursor-grab touch-none items-center rounded hover:text-sky-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 active:cursor-grabbing"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-lg">drag_indicator</span>
          </button>
          <span className="flex flex-col">
            <button
              type="button"
              onClick={() => onMove(index, -1)}
              disabled={isFirst}
              aria-label={`Move ${row.name} up`}
              className="leading-none hover:text-sky-600 disabled:opacity-30"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-base">keyboard_arrow_up</span>
            </button>
            <button
              type="button"
              onClick={() => onMove(index, 1)}
              disabled={isLast}
              aria-label={`Move ${row.name} down`}
              className="leading-none hover:text-sky-600 disabled:opacity-30"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-base">keyboard_arrow_down</span>
            </button>
          </span>
          <span className="w-4 text-xs font-bold text-sky-700 dark:text-ice">{index + 1}</span>
        </div>
      </td>

      <td className="px-3 py-3.5">
        <button
          type="button"
          onClick={() => onSelect(row.id)}
          title="Log this movement"
          className="text-left font-semibold text-slate-900 hover:text-sky-700 dark:text-white dark:hover:text-ice"
        >
          {row.name}
        </button>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[11px] text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-sky-700 dark:text-ice">{row.muscle}</span>
          <span>•</span>
          <span>{row.cue}</span>
        </div>
      </td>

      <td className="px-2 py-3.5 text-center">
        <input type="number" min="1" value={row.sets} onChange={num("sets")} aria-label={`Sets for ${row.name}`} className={`${inputBase} w-12`} />
      </td>
      <td className="px-2 py-3.5 text-center">
        <input type="text" value={row.reps} onChange={text("reps")} aria-label={`Target reps for ${row.name}`} className={`${inputBase} w-16 text-xs`} />
      </td>
      <td className="px-2 py-3.5 text-center">
        <input type="number" min="0" step="0.5" value={row.load} onChange={num("load")} aria-label={`Load for ${row.name}`} className={`${inputBase} w-20`} />
      </td>
      <td className="px-2 py-3.5 text-center">
        <input
          type="number"
          min="5"
          max="10"
          step="0.5"
          value={row.rpe}
          onChange={num("rpe")}
          aria-label={`RPE for ${row.name}`}
          className={`h-8 w-14 rounded-md border px-1 text-center text-xs font-bold focus:outline-none focus:ring-2 focus:ring-sky-500 ${rpeClasses(row.rpe)}`}
        />
      </td>
      <td className="px-2 py-3.5 text-center">
        <input type="number" min="0" step="15" value={row.rest} onChange={num("rest")} aria-label={`Rest seconds for ${row.name}`} className={`${inputBase} w-14 text-xs`} />
      </td>

      <td className="py-3.5 pl-1 pr-4 text-right">
        <div className="flex items-center justify-end gap-0.5">
          <button
            type="button"
            onClick={() => onDuplicate(row.id)}
            title="Duplicate row"
            aria-label={`Duplicate ${row.name}`}
            className={`${iconButton} hover:bg-sky-100/60 hover:text-sky-600 dark:hover:bg-slate-700`}
          >
            <span aria-hidden="true" className="material-symbols-outlined text-lg">content_copy</span>
          </button>
          <button
            type="button"
            onClick={() => onDelete(row.id)}
            title="Remove row"
            aria-label={`Remove ${row.name}`}
            className={`${iconButton} hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950 dark:hover:text-rose-300`}
          >
            <span aria-hidden="true" className="material-symbols-outlined text-lg">delete</span>
          </button>
        </div>
      </td>
    </tr>
  );
}