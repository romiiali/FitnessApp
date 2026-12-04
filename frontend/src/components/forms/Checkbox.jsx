import { forwardRef } from "react";

const Checkbox = forwardRef(function Checkbox({ id, tone = "light", error, className = "", children, ...rest }, ref) {
  const isNight = tone === "night";
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="flex select-none items-start gap-2.5">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          className={`mt-0.5 h-4 w-4 shrink-0 rounded ${isNight ? "accent-ice" : "accent-sky-700"}`}
          {...rest}
        />
        <span className={`text-xs font-medium ${isNight ? "text-frost-dim" : "text-slate-700 dark:text-slate-300"}`}>
          {children}
        </span>
      </label>
      {error && (
        <p
          id={errorId}
          className={`mt-1.5 flex items-center gap-1 text-xs font-semibold ${isNight ? "text-rose-300" : "text-rose-700 dark:text-rose-400"}`}
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[15px]">error</span>
          {error}
        </p>
      )}
    </div>
  );
});

export default Checkbox;
