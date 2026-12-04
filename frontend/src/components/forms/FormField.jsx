import { cloneElement, isValidElement } from "react";

const LABEL = {
  light: "text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300",
  night: "text-xs font-semibold uppercase tracking-wide text-mist",
};

const HINT = {
  light: "text-[11px] text-slate-600 dark:text-slate-400",
  night: "text-[11px] text-mist",
};

const ERROR = {
  light: "text-rose-700 dark:text-rose-400",
  night: "text-rose-300",
};

export default function FormField({
  id,
  label,
  hint,
  error,
  tone = "light",
  labelAside,
  className = "",
  children,
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  let control = children;
  if (isValidElement(children)) {
    const describedBy = [children.props["aria-describedby"], hintId, errorId].filter(Boolean).join(" ");
    control = cloneElement(children, {
      id,
      tone,
      "aria-describedby": describedBy || undefined,
      "aria-invalid": error ? true : undefined,
    });
  }

  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className={LABEL[tone]}>
          {label}
        </label>
        {labelAside}
      </div>
      {control}
      {hint && (
        <p id={hintId} className={HINT[tone]}>
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className={`flex items-center gap-1 text-xs font-semibold ${ERROR[tone]}`}>
          <span aria-hidden="true" className="material-symbols-outlined text-[15px]">error</span>
          {error}
        </p>
      )}
    </div>
  );
}
