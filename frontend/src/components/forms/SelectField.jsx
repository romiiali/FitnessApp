import { forwardRef } from "react";
import { boxClass, controlClass, iconClass } from "./fieldStyles";

function toOption(option) {
  return typeof option === "string" ? { value: option, label: option } : option;
}

const SelectField = forwardRef(function SelectField(
  { tone = "light", icon, options = [], className = "", children, ...rest },
  ref
) {
  return (
    <div className={`relative ${boxClass(tone, rest["aria-invalid"])} ${className}`}>
      {icon && (
        <span aria-hidden="true" className={`material-symbols-outlined pointer-events-none mr-3 text-[20px] ${iconClass(tone)}`}>
          {icon}
        </span>
      )}
      <select
        ref={ref}
        className={`${controlClass(tone)} cursor-bar appearance-none pr-8 ${tone === "night" ? "[&>option]:bg-night-card" : "dark:[&>option]:bg-slate-800"}`}
        {...rest}
      >
        {children ||
          options.map(toOption).map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
      </select>
      <span
        aria-hidden="true"
        className={`material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[20px] ${iconClass(tone)}`}
      >
        expand_more
      </span>
    </div>
  );
});

export default SelectField;
