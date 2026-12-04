import { forwardRef, useState } from "react";
import { iconClass } from "./fieldStyles";
import TextInput from "./TextInput";

const PasswordInput = forwardRef(function PasswordInput(
  { tone = "light", icon = "lock", label = "passcode", ...rest },
  ref
) {
  const [visible, setVisible] = useState(false);

  const toggle = (
    <button
      type="button"
      onClick={() => setVisible((current) => !current)}
      aria-controls={rest.id}
      aria-label={visible ? `Hide ${label}` : `Show ${label}`}
      className={`rounded-lg p-1 transition-colors ${iconClass(tone)} ${tone === "night" ? "hover:text-white" : "hover:text-slate-900 dark:hover:text-white"}`}
    >
      <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
        {visible ? "visibility_off" : "visibility"}
      </span>
    </button>
  );

  return <TextInput ref={ref} tone={tone} icon={icon} type={visible ? "text" : "password"} suffix={toggle} {...rest} />;
});

export default PasswordInput;
