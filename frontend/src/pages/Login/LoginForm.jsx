import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import FormField from "../../components/forms/FormField";
import PasswordInput from "../../components/forms/PasswordInput";
import PhoneInput from "../../components/forms/PhoneInput";
import SelectField from "../../components/forms/SelectField";
import { branches, demoAccounts, mobileNetworks } from "../../data/club";
import { firstErrorField, validatePasscode, validatePhone } from "../../utils/validation";

const FIELD_ORDER = ["phone", "passcode"];

export default function LoginForm({ initialPhone = "" }) {
  const navigate = useNavigate();
  const [values, setValues] = useState({ phone: initialPhone, passcode: "", branch: branches[0].id });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const refs = { phone: useRef(null), passcode: useRef(null) };

  const branchOptions = branches.map((branch) => ({ value: branch.id, label: `${branch.name} — ${branch.turnstile}` }));

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: "" }));
  }

  function validate(data) {
    return { phone: validatePhone(data.phone), passcode: validatePasscode(data.passcode) };
  }

  function signIn(data) {
    const found = validate(data);
    setErrors(found);
    const firstBad = firstErrorField(found, FIELD_ORDER);
    if (firstBad) {
      refs[firstBad].current?.focus();
      return;
    }
    setSubmitting(true);
    navigate("/dashboard");
  }

  function handleSubmit(event) {
    event.preventDefault();
    signIn(values);
  }

  function signInAsDemo(account) {
    const data = { ...values, phone: account.phone, passcode: account.passcode };
    setValues(data);
    signIn(data);
  }

  return (
    <>
      <form noValidate onSubmit={handleSubmit} className="space-y-4" aria-labelledby="login-title">
        <FormField
          id="login-phone"
          label="Egypt Registered Mobile Number"
          hint={mobileNetworks}
          error={errors.phone}
          tone="night"
        >
          <PhoneInput
            ref={refs.phone}
            name="phone"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
          />
        </FormField>

        <FormField id="login-passcode" label="6-Digit Athlete Passcode" error={errors.passcode} tone="night">
          <PasswordInput
            ref={refs.passcode}
            name="passcode"
            icon="pin"
            inputMode="numeric"
            maxLength={6}
            autoComplete="current-password"
            placeholder="••••••"
            inputClassName="font-mono tracking-widest"
            value={values.passcode}
            onChange={(event) => update("passcode", event.target.value.replace(/\D/g, ""))}
          />
        </FormField>

        <FormField id="login-branch" label="Current Gym Turnstile" tone="night">
          <SelectField
            name="branch"
            options={branchOptions}
            value={values.branch}
            onChange={(event) => update("branch", event.target.value)}
          />
        </FormField>

        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-ice to-ice-strong py-3.5 font-headline text-sm font-black uppercase tracking-wider text-ink shadow-lg shadow-ice/20 transition-all hover:from-ice-soft hover:to-ice-strong disabled:opacity-70"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-xl">login</span>
            <span>Authenticate &amp; Open Turnstile</span>
          </button>
        </div>
      </form>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-night-line/70 pt-4 text-xs text-mist sm:flex-row">
        <span id="fast-login">Fast athlete login:</span>
        <div role="group" aria-labelledby="fast-login" className="flex flex-wrap items-center justify-center gap-2">
          {demoAccounts.map((account) => (
            <button
              key={account.label}
              type="button"
              onClick={() => signInAsDemo(account)}
              className="rounded-lg border border-night-line bg-night-input px-3 py-1.5 font-semibold text-ice-soft transition hover:border-ice"
            >
              {account.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
