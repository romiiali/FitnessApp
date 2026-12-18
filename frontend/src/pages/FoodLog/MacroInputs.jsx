import FormField from "../../components/forms/FormField";
import TextInput from "../../components/forms/TextInput";

const MACROS = [
  { key: "p", label: "Protein", icon: "fitness_center" },
  { key: "c", label: "Carbs", icon: "bolt" },
  { key: "f", label: "Healthy Fats", icon: "opacity" },
  { key: "fiber", label: "Dietary Fiber", icon: "grass" },
];

export default function MacroInputs({ values, errors = {}, onChange }) {
  const unit = <span className="pl-2 text-[11px] font-semibold text-slate-600 dark:text-slate-400">g</span>;

  return (
    <fieldset>
      <legend className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
        Macronutrient Breakdown (Live Split)
      </legend>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {MACROS.map((macro) => (
          <FormField key={macro.key} id={`macro-${macro.key}`} label={macro.label} error={errors[macro.key]}>
            <TextInput
              type="number"
              min="0"
              step="0.1"
              inputMode="decimal"
              icon={macro.icon}
              suffix={unit}
              placeholder="0"
              value={values[macro.key]}
              onChange={(event) => onChange(macro.key, event.target.value)}
            />
          </FormField>
        ))}
      </div>
    </fieldset>
  );
}
