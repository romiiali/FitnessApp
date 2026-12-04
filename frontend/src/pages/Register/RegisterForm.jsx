import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Checkbox from "../../components/forms/Checkbox";
import FormField from "../../components/forms/FormField";
import PasswordInput from "../../components/forms/PasswordInput";
import PhoneInput from "../../components/forms/PhoneInput";
import SelectField from "../../components/forms/SelectField";
import TextInput from "../../components/forms/TextInput";
import { branches, goals, mobileNetworks } from "../../data/club";
import { digitsOnly, firstErrorField, validateEmail, validatePasscode, validatePhone } from "../../utils/validation";

const FIELD_ORDER = ["fullname", "phone", "email", "password", "confirm", "terms"];

const EMPTY = {
  fullname: "",
  phone: "",
  email: "",
  password: "",
  confirm: "",
  goal: goals[0],
  branch: branches[0].id,
  terms: false,
};

export default function RegisterForm({ method }) {
  const navigate = useNavigate();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const refs = {
    fullname: useRef(null),
    phone: useRef(null),
    email: useRef(null),
    password: useRef(null),
    confirm: useRef(null),
    terms: useRef(null),
  };

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: "" }));
  }

  function validate() {
    const found = {};
    if (values.fullname.trim().length < 3) found.fullname = "Enter your full name (at least 3 letters).";
    if (method === "phone") found.phone = validatePhone(values.phone);
    if (method === "email") found.email = validateEmail(values.email);
    found.password = validatePasscode(values.password);
    if (!found.password && values.confirm !== values.password) found.confirm = "The two passcodes do not match.";
    if (!values.confirm && !found.confirm) found.confirm = "Repeat your passcode.";
    if (!values.terms) found.terms = "You must accept the Club Bylaws to continue.";
    return found;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    const firstBad = firstErrorField(found, FIELD_ORDER);
    if (firstBad) {
      refs[firstBad].current?.focus();
      return;
    }
    navigate("/login", {
      state: {
        registeredName: values.fullname.trim(),
        phone: method === "phone" ? digitsOnly(values.phone) : "",
      },
    });
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-5" aria-labelledby="register-title">
      <FormField id="fullname" label="Full Name" error={errors.fullname} tone="night">
        <TextInput
          ref={refs.fullname}
          name="fullname"
          icon="person"
          autoComplete="name"
          placeholder="Omar Hassan"
          value={values.fullname}
          onChange={(event) => update("fullname", event.target.value)}
        />
      </FormField>

      {method === "phone" ? (
        <FormField
          id="phone"
          label="Egypt Registered Mobile Number"
          hint={`${mobileNetworks} Format 10X XXX XXXX.`}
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
      ) : (
        <FormField id="email" label="Member Portal Email Address" error={errors.email} tone="night">
          <TextInput
            ref={refs.email}
            name="email"
            type="email"
            icon="mail"
            autoComplete="email"
            placeholder="athlete.cairo@fit99.com"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
          />
        </FormField>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField id="password" label="6-Digit Passcode" error={errors.password} tone="night">
          <PasswordInput
            ref={refs.password}
            name="password"
            icon="vpn_key"
            inputMode="numeric"
            maxLength={6}
            autoComplete="new-password"
            placeholder="6 digits"
            aria-describedby="password-hint"
            value={values.password}
            onChange={(event) => update("password", event.target.value.replace(/\D/g, ""))}
          />
        </FormField>
        <FormField id="confirm" label="Confirm Passcode" error={errors.confirm} tone="night">
          <PasswordInput
            ref={refs.confirm}
            name="confirm"
            label="confirm passcode"
            inputMode="numeric"
            maxLength={6}
            autoComplete="new-password"
            placeholder="Repeat passcode"
            value={values.confirm}
            onChange={(event) => update("confirm", event.target.value.replace(/\D/g, ""))}
          />
        </FormField>
      </div>
      <p id="password-hint" className="-mt-2 text-[11px] text-mist">
        Use 6 digits. You type the same passcode at the gate and on the sign-in page.
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField id="goal" label="Primary Goal" tone="night">
          <SelectField name="goal" options={goals} value={values.goal} onChange={(event) => update("goal", event.target.value)} />
        </FormField>
        <FormField id="branch" label="Home Branch" tone="night">
          <SelectField
            name="branch"
            options={branches.map((branch) => ({ value: branch.id, label: branch.name }))}
            value={values.branch}
            onChange={(event) => update("branch", event.target.value)}
          />
        </FormField>
      </div>

      <Checkbox
        ref={refs.terms}
        id="terms"
        name="terms"
        tone="night"
        checked={values.terms}
        error={errors.terms}
        onChange={(event) => update("terms", event.target.checked)}
      >
        I agree to the Club Bylaws and Privacy Agreement.
      </Checkbox>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-ice via-ice-strong to-sky-600 px-6 py-4 font-headline text-base font-extrabold text-ink shadow-xl shadow-ice/20 transition-all duration-200 hover:from-ice-soft hover:to-ice-strong active:scale-[0.99]"
      >
        <span>Claim Pass &amp; Activate Access</span>
        <span aria-hidden="true" className="material-symbols-outlined text-[20px]">arrow_forward</span>
      </button>
    </form>
  );
}
