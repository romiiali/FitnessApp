import { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import FormField from "../../components/forms/FormField";
import SelectField from "../../components/forms/SelectField";
import TextInput from "../../components/forms/TextInput";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { foodLogCoachNote, mealWindows } from "../../data/meals";
import useFetch from "../../hooks/useFetch";
import { createMeal, deleteMeal, listMealsByDate, updateMeal } from "../../services/mealService";
import { todayISO } from "../../utils/date";
import { formatKcal } from "../../utils/format";
import FoodItemForm from "./FoodItemForm";
import FoodItemRow from "./FoodItemRow";
import MealTotalsPanel from "./MealTotalsPanel";
import MealWindowPicker from "./MealWindowPicker";
import { macrosToKcal, roundTotals, sumItems } from "./mealMath";

const EMPTY_DRAFT = { name: "", cat: "protein", qty: "", unit: "g", kcal: "", p: "", c: "", f: "", fiber: "", notes: "" };
const STATUS_OPTIONS = [
  { value: "logged", label: "Eaten" },
  { value: "planned", label: "Planned" },
];
const ITEM_FIELDS = ["name", "qty", "kcal", "p", "c", "f", "fiber"];
const ITEM_FIELD_IDS = { name: "food-name", qty: "portion-qty", kcal: "portion-kcal", p: "macro-p", c: "macro-c", f: "macro-f", fiber: "macro-fiber" };

let nextId = 1;
function withId(item) {
  nextId += 1;
  return { ...item, id: `item-${Date.now()}-${nextId}` };
}

function toNumber(value) {
  const number = parseFloat(value);
  return Number.isFinite(number) && number > 0 ? number : 0;
}

function currentTime() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

// The form for one meal. FoodLogPage gives it a saved meal to edit, or null for a new one.
export default function MealEditor({ meal }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const isEdit = Boolean(meal);

  const [mealWindow, setMealWindow] = useState(meal?.window ?? "Lunch");
  const [date, setDate] = useState(meal?.date ?? todayISO());
  const [time, setTime] = useState(meal?.time ?? currentTime());
  const [status, setStatus] = useState(meal?.status ?? "logged");
  const [items, setItems] = useState(() => (meal ? meal.items.map(withId) : []));
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const [errors, setErrors] = useState({});
  const [mealErrors, setMealErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const nameRef = useRef(null);
  const dateRef = useRef(null);
  const timeRef = useRef(null);

  const totals = useMemo(() => sumItems(items), [items]);

  // Calories already eaten that day = the other logged meals of this date.
  const dayMeals = useFetch((signal) => listMealsByDate(user.id, date, { signal }), [user.id, date]);
  const priorKcal = useMemo(
    () =>
      (dayMeals.data || [])
        .filter((other) => other.status === "logged" && other.id !== meal?.id)
        .reduce((sum, other) => sum + Number(other.totals?.kcal || 0), 0),
    [dayMeals.data, meal]
  );
  const targetKcal = user.targets?.kcal || 2200;

  function updateDraft(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: "" }));
  }

  function clearMealError(field) {
    if (mealErrors[field]) setMealErrors((current) => ({ ...current, [field]: "" }));
  }

  function autoCalc() {
    setDraft((current) => ({ ...current, kcal: String(macrosToKcal(current)) }));
  }

  function resetDraft() {
    setDraft(EMPTY_DRAFT);
    setEditingId(null);
    setErrors({});
  }

  function validateItem() {
    const found = {};
    if (!draft.name.trim()) found.name = "Enter the food name.";
    if (toNumber(draft.qty) === 0) found.qty = "Enter a portion bigger than 0.";
    // Empty is allowed (kcal is then calculated); anything typed must be a number of 0 or more.
    ["kcal", "p", "c", "f", "fiber"].forEach((field) => {
      const value = draft[field];
      if (value === "") return;
      if (!Number.isFinite(Number(value))) found[field] = "Enter a number.";
      else if (Number(value) < 0) found[field] = "Cannot be negative.";
    });
    return found;
  }

  function submitItem() {
    const found = validateItem();
    setErrors(found);
    const firstBad = ITEM_FIELDS.find((field) => found[field]);
    if (firstBad) {
      document.getElementById(ITEM_FIELD_IDS[firstBad])?.focus();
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
      setNotice(`Updated ${item.name}.`);
    } else {
      setItems((current) => [...current, withId(item)]);
      setNotice(`Added ${item.name} (${formatKcal(item.kcal)}) to ${mealWindow}.`);
    }
    clearMealError("items");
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
    setNotice(`Removed ${item.name}.`);
  }

  function validateMeal() {
    const found = {};
    if (!date) found.date = "Choose the date of this meal.";
    else if (status === "logged" && date > todayISO()) found.date = "A meal you already ate cannot be in the future. Mark it as planned instead.";
    if (!time) found.time = "Enter the time of the meal.";
    if (items.length === 0) found.items = "Add at least one food item before saving.";
    return found;
  }

  async function saveMeal() {
    const found = validateMeal();
    setMealErrors(found);
    if (found.date) return dateRef.current?.focus();
    if (found.time) return timeRef.current?.focus();
    if (found.items) return nameRef.current?.focus();

    const payload = {
      userId: user.id,
      date,
      window: mealWindow,
      time,
      status,
      items: items.map(({ id, ...item }) => item), // local row ids are not saved
      totals: roundTotals(totals),
    };

    setSaving(true);
    try {
      if (isEdit) await updateMeal(meal.id, payload);
      else await createMeal(payload);
      showToast(`${isEdit ? "Updated" : "Saved"} ${mealWindow} (${formatKcal(payload.totals.kcal)}).`);
      navigate("/nutrition");
    } catch (error) {
      // Keep everything the user typed so they can try again.
      showToast(error.message, "error");
      setSaving(false);
    }
  }

  async function confirmDelete() {
    setDeleting(true);
    try {
      await deleteMeal(meal.id);
      showToast(`Deleted ${meal.window} from ${meal.date}.`);
      navigate("/nutrition");
    } catch (error) {
      showToast(error.message, "error");
      setDeleting(false);
      setConfirmOpen(false);
    }
  }

  return (
    <>
      <div role="status" aria-live="polite">
        {notice && (
          <p className="flex flex-wrap items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm font-medium text-sky-900 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-100">
            <span aria-hidden="true" className="material-symbols-outlined text-[20px]">info</span>
            {notice}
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <FormField id="meal-date" label="Log Date" error={mealErrors.date}>
                <TextInput
                  ref={dateRef}
                  type="date"
                  icon="calendar_today"
                  max={status === "logged" ? todayISO() : undefined}
                  value={date}
                  onChange={(event) => {
                    setDate(event.target.value);
                    clearMealError("date");
                  }}
                />
              </FormField>
              <FormField id="meal-time" label="Time Consumed" error={mealErrors.time}>
                <TextInput
                  ref={timeRef}
                  type="time"
                  icon="schedule"
                  value={time}
                  onChange={(event) => {
                    setTime(event.target.value);
                    clearMealError("time");
                  }}
                />
              </FormField>
              <FormField id="meal-status" label="Status">
                <SelectField
                  icon="task_alt"
                  options={STATUS_OPTIONS}
                  value={status}
                  onChange={(event) => {
                    setStatus(event.target.value);
                    clearMealError("date");
                  }}
                />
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

            {mealErrors.items && (
              <p id="meal-items-error" role="alert" className="text-xs font-semibold text-rose-700 dark:text-rose-400">
                {mealErrors.items}
              </p>
            )}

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
          priorKcal={priorKcal}
          targetKcal={targetKcal}
          coachNote={foodLogCoachNote}
          saving={saving}
          saveLabel={isEdit ? "Save Changes" : "Save Food Entry"}
          onSave={saveMeal}
          onDelete={isEdit ? () => setConfirmOpen(true) : undefined}
        />
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this meal?"
        message={`${meal?.window ?? "This meal"} on ${meal?.date ?? ""} and all its items will be removed. This cannot be undone.`}
        confirmLabel="Delete meal"
        busy={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}
