import FormField from "../../components/forms/FormField";
import SelectField from "../../components/forms/SelectField";
import TextArea from "../../components/forms/TextArea";
import TextInput from "../../components/forms/TextInput";
import { foodCategories, portionUnits } from "../../data/meals";
import MacroInputs from "./MacroInputs";

export default function FoodItemForm({ draft, errors, editing, nameRef, onChange, onAutoCalc, onSubmit, onCancelEdit }) {
  const categoryOptions = Object.entries(foodCategories).map(([value, category]) => ({ value, label: category.label }));

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit();
  }

  const autoCalc = (
    <button
      type="button"
      onClick={onAutoCalc}
      className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-tight text-brand hover:underline dark:text-ice"
    >
      <span aria-hidden="true" className="material-symbols-outlined text-[13px]">auto_awesome</span>
      Auto-calc
    </button>
  );

  return (
    <form
      id="food-item-form"
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="item-details-title"
      className="glass-card space-y-5 rounded-2xl p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="item-details-title" className="flex items-center gap-2 font-headline text-sm font-bold uppercase tracking-wider text-brand dark:text-ice">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-sky-500" />
          {editing ? "Edit Item & Macronutrients" : "Item Details & Macronutrients"}
        </h2>
        <span className="whitespace-nowrap text-xs font-semibold text-slate-600 dark:text-slate-400">Step 02 / 03</span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <FormField id="food-name" label="Food Item / Dish Name" error={errors.name} className="md:col-span-7">
          <TextInput
            ref={nameRef}
            name="food"
            icon="search"
            autoComplete="off"
            placeholder="e.g. Grilled Chicken Breast"
            value={draft.name}
            onChange={(event) => onChange("name", event.target.value)}
          />
        </FormField>
        <FormField id="food-category" label="Food Category" className="md:col-span-5">
          <SelectField
            name="category"
            options={categoryOptions}
            value={draft.cat}
            onChange={(event) => onChange("cat", event.target.value)}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
        <FormField id="portion-qty" label="Portion Quantity" error={errors.qty} className="sm:col-span-4">
          <TextInput
            name="quantity"
            type="number"
            min="1"
            inputMode="decimal"
            placeholder="200"
            value={draft.qty}
            onChange={(event) => onChange("qty", event.target.value)}
          />
        </FormField>
        <FormField id="portion-unit" label="Portion Unit" className="sm:col-span-4">
          <SelectField
            name="unit"
            options={portionUnits}
            value={draft.unit}
            onChange={(event) => onChange("unit", event.target.value)}
          />
        </FormField>
        <FormField
          id="portion-kcal"
          label="Energy"
          hint="Leave empty to calculate from macros."
          error={errors.kcal}
          labelAside={autoCalc}
          className="sm:col-span-4"
        >
          <TextInput
            name="kcal"
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="0"
            inputClassName="font-bold"
            suffix={<span className="pl-2 text-[11px] font-bold text-slate-600 dark:text-slate-400">kcal</span>}
            value={draft.kcal}
            onChange={(event) => onChange("kcal", event.target.value)}
          />
        </FormField>
      </div>

      <MacroInputs values={draft} errors={errors} onChange={onChange} />

      <FormField id="meal-notes" label="Meal Notes & Cooking Preparation">
        <TextArea
          name="notes"
          rows={2}
          placeholder="e.g. Cooked with 1 tsp olive oil, seasoned with salt and rosemary."
          value={draft.notes}
          onChange={(event) => onChange("notes", event.target.value)}
        />
      </FormField>

      <div className="flex flex-wrap justify-end gap-2">
        {editing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-xl border border-sky-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Cancel Edit
          </button>
        )}
        <button
          type="submit"
          className="flex items-center gap-1.5 rounded-xl bg-sky-100 px-4 py-2.5 text-xs font-bold text-brand transition-all hover:bg-sky-200 dark:bg-sky-900/50 dark:text-ice dark:hover:bg-sky-900"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-base">{editing ? "save" : "add"}</span>
          <span>{editing ? "Update Item" : "Add to Meal"}</span>
        </button>
      </div>
    </form>
  );
}
