const METHODS = [
  { value: "phone", label: "Phone (+20)" },
  { value: "email", label: "Email" },
];

export default function MethodToggle({ value, onChange }) {
  return (
    <fieldset className="flex items-center gap-2 self-start sm:self-center">
      <legend className="sr-only">Register with</legend>
      <span aria-hidden="true" className="mr-1 hidden text-xs text-mist md:inline">Identify via:</span>
      {METHODS.map((method) => (
        <label
          key={method.value}
          className="cursor-bar rounded-xl border border-night-edge bg-night-input px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-mist transition-colors hover:text-white has-[:checked]:border-ice/40 has-[:checked]:bg-ice/15 has-[:checked]:font-bold has-[:checked]:text-ice has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ice"
        >
          <input
            type="radio"
            name="method"
            value={method.value}
            checked={value === method.value}
            onChange={() => onChange(method.value)}
            className="sr-only"
          />
          {method.label}
        </label>
      ))}
    </fieldset>
  );
}
