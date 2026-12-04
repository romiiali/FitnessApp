import { forwardRef } from "react";
import { boxClass, controlClass, iconClass } from "./fieldStyles";

const TextInput = forwardRef(function TextInput(
  { tone = "light", icon, prefix, suffix, type = "text", className = "", inputClassName = "", ...rest },
  ref
) {
  return (
    <div className={`${boxClass(tone, rest["aria-invalid"])} ${className}`}>
      {prefix}
      {icon && (
        <span aria-hidden="true" className={`material-symbols-outlined mr-3 text-[20px] ${iconClass(tone)}`}>
          {icon}
        </span>
      )}
      <input ref={ref} type={type} className={`${controlClass(tone)} ${inputClassName}`} {...rest} />
      {suffix}
    </div>
  );
});

export default TextInput;
