import { forwardRef } from "react";
import { boxClass, controlClass } from "./fieldStyles";

const TextArea = forwardRef(function TextArea({ tone = "light", rows = 3, className = "", ...rest }, ref) {
  return (
    <div className={`${boxClass(tone, rest["aria-invalid"])} ${className}`}>
      <textarea ref={ref} rows={rows} className={`${controlClass(tone)} resize-none`} {...rest} />
    </div>
  );
});

export default TextArea;
