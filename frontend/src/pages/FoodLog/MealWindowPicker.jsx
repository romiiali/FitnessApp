export default function MealWindowPicker({ windows, value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
        Select Meal Window
      </legend>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {windows.map((window, index) => (
          <label
            key={window}
            className={`cursor-bar rounded-xl border border-slate-400 bg-sky-50/60 px-3 py-2.5 text-center text-xs font-medium text-slate-700 transition-all hover:bg-sky-100 hover:text-slate-900 has-[:checked]:border-brand has-[:checked]:bg-brand has-[:checked]:font-bold has-[:checked]:text-white has-[:checked]:shadow-sm has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand dark:border-slate-600 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-700 dark:has-[:checked]:border-ice dark:has-[:checked]:bg-ice dark:has-[:checked]:text-ink ${
              index === windows.length - 1 && windows.length % 2 === 1 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <input
              type="radio"
              name="meal-window"
              value={window}
              checked={value === window}
              onChange={() => onChange(window)}
              className="sr-only"
            />
            {window}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
