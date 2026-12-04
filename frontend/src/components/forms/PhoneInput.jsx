import { forwardRef } from "react";
import TextInput from "./TextInput";

const PhoneInput = forwardRef(function PhoneInput({ tone = "light", ...rest }, ref) {
  const isNight = tone === "night";

  const prefix = (
    <span
      className={`mr-3.5 flex select-none items-center gap-1.5 border-r py-2 pr-3.5 ${
        isNight ? "border-night-line" : "border-slate-300 dark:border-slate-600"
      }`}
    >
      <span aria-hidden="true" className="text-base">🇪🇬</span>
      <span className={`font-headline text-sm font-bold ${isNight ? "text-white" : "text-slate-900 dark:text-white"}`}>
        <span className="sr-only">Egypt country code</span>+20
      </span>
    </span>
  );

  return (
    <TextInput
      ref={ref}
      tone={tone}
      type="tel"
      inputMode="tel"
      autoComplete="tel-national"
      placeholder="10X XXX XXXX"
      prefix={prefix}
      {...rest}
    />
  );
});

export default PhoneInput;
