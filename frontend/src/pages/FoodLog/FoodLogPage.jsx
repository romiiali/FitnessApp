import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import FormField from "../../components/forms/FormField";
import SelectField from "../../components/forms/SelectField";
import TextInput from "../../components/forms/TextInput";
import { foodLogCoachNote, logDates, mealWindows, nutritionTargets, sampleMealItems } from "../../data/meals";
import usePageTitle from "../../hooks/usePageTitle";
import { formatKcal } from "../../utils/format";
import FoodItemForm from "./FoodItemForm";
import FoodItemRow from "./FoodItemRow";
import FoodLogHeader from "./FoodLogHeader";
import MealTotalsPanel from "./MealTotalsPanel";
import MealWindowPicker from "./MealWindowPicker";
import { macrosToKcal, sumItems } from "./mealMath";

const STORAGE_KEY = "fit99-food-log";

const EMPTY_DRAFT = { name: "", cat: "protein", qty: "", unit: "g", kcal: "", p: "", c: "", f: "", fiber: "", notes: "" };

let nextId = 1;
function withId(item) {
  nextId += 1;
  return { ...item, id: `item-${Date.now()}-${nextId}` };
}

function toNumber(value) {
  const number = parseFloat(value);
  return Number.isFinite(number) && number > 0 ? number : 0;
}

export default function FoodLogPage() {
  usePageTitle("Log Food");

  const [mealWindow, setMealWindow] = useState("Lunch");
  const [logDate, setLogDate] = useState(logDates[0]);
  const [time, setTime] = useState("13:15");
  const [items, setItems] = useState(() => sampleMealItems.map(withId));
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState(null);
  const nameRef = useRef(null);

  const totals = useMemo(() => sumItems(items), [items]);

  function updateDraft(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: "" }));
  }

  function autoCalc() {
    setDraft((current) => ({ ...current, kcal: String(macrosToKcal(current)) }));
  }

  function resetDraft() {
    setDraft(EMPTY_DRAFT);
    setEditingId(null);
    setErrors({});
  }

  function submitItem() {
    const found = {};
    if (!draft.name.trim()) found.name = "Enter the food name.";
    if (toNumber(draft.qty) === 0) found.qty = "Enter a portion bigger than 0.";
    if (draft.kcal !== "" && Number(draft.kcal) < 0) found.kcal = "Energy cannot be negative.";
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(found.name ? "food-name" : found.qty ? "portion-qty" : "portion-kcal")?.focus();
      return;
    }

    const macros = { p: toNumber(draft.p), c: toNumber(draft.c), f: toNumber(draft.f) };
    const item = {
      name: draft.name.trim(),
      cat: draft.cat,
      qty: toNumber(draft.qty),
      unit: draft.unit,
      kcal: draft.kcal === "" ? macrosToKcal(macros) : Math.round(toNumber(draft.kcal)),
      ...macros,
      fiber: toNumber(draft.fiber),
      notes: draft.notes.trim(),
    };

    if (editingId) {
      setItems((current) => current.map((existing) => (existing.id === editingId ? { ...item, id: editingId } : existing)));
      setStatus({ tone: "info", text: `Updated ${item.name}.` });
    } else {
      setItems((current) => [...current, withId(item)]);
      setStatus({ tone: "info", text: `Added ${item.name} (${formatKcal(item.kcal)}) to ${mealWindow}.` });
    }
    resetDraft();
  }

  function editItem(item) {
    setEditingId(item.id);
    setErrors({});
    setDraft({
      name: item.name,
      cat: item.cat,
      qty: String(item.qty),
      unit: item.unit,
      kcal: String(item.kcal),
      p: String(item.p),
      c: String(item.c),
      f: String(item.f),
      fiber: item.fiber ? String(item.fiber) : "",
      notes: item.notes || "",
    });
    nameRef.current?.focus();
  }

  function removeItem(item) {
    setItems((current) => current.filter((existing) => existing.id !== item.id));
    if (editingId === item.id) resetDraft();
    setStatus({ tone: "info", text: `Removed ${item.name}.` });
  }

  function saveMeal() {
    if (items.length === 0) return;
    const entry = {
      id: Date.now(),
      window: mealWindow,
      date: logDate,
      time,
      items,
      totals,
      savedAt: new Date().toISOString(),
    };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...saved, entry]));
      setStatus({ tone: "success", text: `Saved ${mealWindow} (${formatKcal(totals.kcal)}) to your log.` });
    } catch (error) {
      setStatus({ tone: "error", text: "Could not save on this device. Storage may be blocked in private mode." });
    }
  }

  const statusStyles = {
    info: "border-sky-200 bg-sky-50 text-sky-900 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-100",
    success: "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950 dark:text-emerald-100",
    error: "border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950 dark:text-rose-100",
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
      <FoodLogHeader />

      <div role="status" aria-live="polite">
        {status && (
          <p className={`flex flex-wrap items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${statusStyles[status.tone]}`}>
            <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
              {status.tone === "error" ? "error" : status.tone === "success" ? "task_alt" : "info"}
            </span>
            {status.text}
            {status.tone === "success" && (
              <Link to="/nutrition" className="font-bold underline underline-offset-2">
                View nutrition plan
              </Link>
            )}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-6 lg:col-span-8">
          <section aria-labelledby="meal-timing-title" className="glass-card space-y-5 rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 id="meal-timing-title" className="flex items-center gap-2 font-headline text-sm font-bold uppercase tracking-wider text-brand dark:text-ice">
                <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-sky-500" />
                Target Meal &amp; Timing
              </h2>
              <span className="whitespace-nowrap text-xs font-semibold text-slate-600 dark:text-slate-400">Step 01 / 03</span>
            </div>

            <MealWindowPicker windows={mealWindows} value={mealWindow} onChange={setMealWindow} />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField id="meal-date" label="Log Date">
                <SelectField icon="calendar_today" options={logDates} value={logDate} onChange={(event) => setLogDate(event.target.value)} />
              </FormField>
              <FormField id="meal-time" label="Time Consumed">
                <TextInput type="time" icon="schedule" value={time} onChange={(event) => setTime(event.target.value)} />
              </FormField>
            </div>
          </section>

          <FoodItemForm
            draft={draft}
            errors={errors}
            editing={Boolean(editingId)}
            nameRef={nameRef}
            onChange={updateDraft}
            onAutoCalc={autoCalc}
            onSubmit={submitItem}
            onCancelEdit={resetDraft}
          />

          <section aria-labelledby="ingredients-title" className="glass-card space-y-4 rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 id="ingredients-title" className="font-headline text-sm font-bold uppercase tracking-wider text-brand dark:text-ice">
                  Meal Ingredients (Step 03 / 03)
                </h2>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {items.length} {items.length === 1 ? "item" : "items"} in this {mealWindow.toLowerCase()} log
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  resetDraft();
                  nameRef.current?.focus();
                }}
                className="flex shrink-0 items-center gap-1.5 rounded-xl bg-sky-100 px-4 py-2 text-xs font-bold text-brand transition-all hover:bg-sky-200 dark:bg-sky-900/50 dark:text-ice dark:hover:bg-sky-900"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-base">add</span>
                <span>Add Ingredient</span>
              </button>
            </div>

            {items.length === 0 ? (
              <div className="rounded-xl border border-dashed border-sky-300 p-8 text-center dark:border-slate-600">
                <span aria-hidden="true" className="material-symbols-outlined text-3xl text-brand dark:text-ice">no_meals</span>
                <p className="mt-2 text-sm font-semibold">No items in this meal yet</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">Fill in the item details above and press “Add to Meal”.</p>
              </div>
            ) : (
              <ul className="space-y-3" aria-label="Ingredients in this meal">
                {items.map((item) => (
                  <FoodItemRow
                    key={item.id}
                    item={item}
                    editing={item.id === editingId}
                    onEdit={() => editItem(item)}
                    onRemove={() => removeItem(item)}
                  />
                ))}
              </ul>
            )}
          </section>
        </div>

        <MealTotalsPanel
          totals={totals}
          priorKcal={nutritionTargets.calories.consumed}
          targetKcal={nutritionTargets.calories.target}
          coachNote={foodLogCoachNote}
          itemCount={items.length}
          onSave={saveMeal}
        />
      </div>
    </div>
  );
}
