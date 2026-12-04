import { useState } from "react";

const OPTIONS = [
  { icon: "fingerprint", label: "Biometric / Passkey" },
  { icon: "sms", label: "Instant SMS Code" },
];

export default function InstantSignup() {
  const [message, setMessage] = useState("");

  return (
    <div className="pt-1">
      <div className="relative flex items-center py-2">
        <span aria-hidden="true" className="flex-grow border-t border-night-line" />
        <span id="instant-title" className="mx-4 text-xs font-semibold uppercase tracking-wider text-mist">
          Or Register Instantly
        </span>
        <span aria-hidden="true" className="flex-grow border-t border-night-line" />
      </div>
      <div role="group" aria-labelledby="instant-title" className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {OPTIONS.map((option) => (
          <button
            key={option.label}
            type="button"
            onClick={() => setMessage(`${option.label} sign-up opens with the live backend in Phase 4. Use the form above for now.`)}
            className="flex h-12 items-center justify-center gap-2.5 rounded-2xl border border-night-line bg-night-input text-sm font-medium text-white transition-all hover:border-ice/50 hover:bg-night-hover"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-ice">{option.icon}</span>
            <span>{option.label}</span>
          </button>
        ))}
      </div>
      <p role="status" className="mt-3 min-h-[1rem] text-center text-xs text-mist">
        {message}
      </p>
    </div>
  );
}
