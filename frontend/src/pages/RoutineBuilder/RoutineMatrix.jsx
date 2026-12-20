import { useState } from "react";
import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";
import MatrixRow from "./MatrixRow";
import EmptyState from "../../components/ui/EmptyState";
import { totalSets } from "../../utils/calc";

export default function RoutineMatrix({
  rows,
  bank,
  activeId,
  onChangeRow,
  onMove,
  onDuplicate,
  onDelete,
  onSelect,
  onAutoOrder,
  onInsert,
  onReorder,
}) {
  const [bankIndex, setBankIndex] = useState(0);

  // Drag with the mouse/finger (after 5 px, so a click is still a click),
  // or with the keyboard: focus the handle, Space to pick up, arrows to move, Space to drop.
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = ({ active, over }) => {
    if (over && active.id !== over.id) onReorder(active.id, over.id);
  };

  const focusBank = () => document.getElementById("bank")?.focus();

  return (
    <section className="min-w-0 overflow-hidden rounded-2xl border border-sky-200/70 bg-white/85 shadow-sm backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/85 xl:col-span-12">
      <div className="flex flex-col justify-between gap-4 border-b border-sky-100 p-5 dark:border-slate-700 sm:p-6 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-700 text-xs font-bold text-white">02</div>
          <div>
            <h2 className="font-headline text-sm font-bold uppercase tracking-wider text-sky-700 dark:text-ice">
              Exercise Sequence Matrix
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Reorder, tune working loads and assign target intensity</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onAutoOrder}
            className="flex min-h-[44px] items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700 transition hover:bg-sky-100 dark:border-slate-600 dark:bg-slate-800 dark:text-ice dark:hover:bg-slate-700"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-base">swap_vert</span>
            Auto-Order by Fatigue
          </button>
          <button
            type="button"
            onClick={focusBank}
            className="flex min-h-[44px] items-center gap-1.5 rounded-xl bg-sky-700 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-sky-800"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-base">add</span>
            Add Movement
          </button>
        </div>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          icon="fitness_center"
          message="No movements yet. Add one from the Exercise Bank."
          actionLabel="Add Movement"
          onAction={focusBank}
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-sky-100 bg-sky-50/60 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-400">
                <th className="w-16 py-3 pl-4 pr-1 text-center">#</th>
                <th className="min-w-[170px] px-3 py-3">Movement Name</th>
                <th className="px-2 py-3 text-center">Sets</th>
                <th className="px-1 py-3 text-center">Reps</th>
                <th className="px-2 py-3 text-center">Load (kg)</th>
                <th className="px-2 py-3 text-center">RPE</th>
                <th className="px-2 py-3 text-center">Rest (s)</th>
                <th className="py-3 pl-1 pr-4 text-right">Actions</th>
              </tr>
            </thead>
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={rows.map((r) => r.id)} strategy={verticalListSortingStrategy}>
            <tbody className="divide-y divide-sky-100/70 text-slate-800 dark:divide-slate-700 dark:text-slate-100">
              {rows.map((row, index) => (
                <MatrixRow
                  key={row.id}
                  row={row}
                  index={index}
                  isFirst={index === 0}
                  isLast={index === rows.length - 1}
                  isActive={row.id === activeId}
                  onChange={onChangeRow}
                  onMove={onMove}
                  onDuplicate={onDuplicate}
                  onDelete={onDelete}
                  onSelect={onSelect}
                />
              ))}
            </tbody>
            </SortableContext>
            </DndContext>
          </table>
        </div>
      )}

      <div className="flex flex-col justify-between gap-3 border-t border-sky-100 bg-sky-50/50 p-4 dark:border-slate-700 dark:bg-slate-800/50 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="bank" className="sr-only">Movement bank</label>
          <select
            id="bank"
            value={bankIndex}
            onChange={(e) => setBankIndex(Number(e.target.value))}
            className="min-h-[44px] max-w-full rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
          >
            {bank.map((item, i) => (
              <option key={item.id} value={i}>{item.name}</option>
            ))}
          </select>
          <button
            type="button"
            disabled={bank.length === 0}
            onClick={() => onInsert(bankIndex)}
            className="flex min-h-[44px] items-center gap-1 rounded-xl bg-sky-100 px-3.5 py-2 text-xs font-bold text-sky-700 transition hover:bg-sky-200 disabled:opacity-50 dark:bg-sky-900/40 dark:text-ice dark:hover:bg-sky-900/60"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-base">playlist_add</span>
            Insert from Exercise Bank
          </button>
        </div>
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {rows.length} movements • {totalSets(rows)} total working sets planned
        </div>
      </div>
    </section>
  );
}