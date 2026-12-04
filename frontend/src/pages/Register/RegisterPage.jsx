import { useState } from "react";
import { Link } from "react-router-dom";
import AuthTabs from "../../components/layout/AuthTabs";
import usePageTitle from "../../hooks/usePageTitle";
import AuthIntro from "../Login/AuthIntro";
import SecurityBadge from "../Login/SecurityBadge";
import InstantSignup from "./InstantSignup";
import MethodToggle from "./MethodToggle";
import RegisterForm from "./RegisterForm";

export default function RegisterPage() {
  usePageTitle("Claim Your Pass");
  const [method, setMethod] = useState("phone");

  return (
    <>
      <AuthIntro
        id="register-title"
        icon="badge"
        badge="Fit 99 Glacier Access Gateway • New Member"
        title="Claim Your Pass & Register"
        text="Create your athlete account to unlock workouts, body metrics, nutrition planning and contactless turnstile entry."
      />

      <div className="relative w-full space-y-6 overflow-hidden rounded-3xl border border-night-line bg-night-card/90 p-6 shadow-2xl backdrop-blur-2xl sm:p-8 lg:p-10">
        <div className="flex flex-col items-center justify-between gap-4 border-b border-night-line/60 pb-2 sm:flex-row">
          <AuthTabs className="w-full sm:w-auto" />
          <MethodToggle value={method} onChange={setMethod} />
        </div>

        <SecurityBadge text="Protected by 256-bit TLS encrypted gate tokens" tag="Instant Gate Pass" tagIcon="nfc" />
        <RegisterForm method={method} />
        <InstantSignup />

        <p className="border-t border-night-line/60 pt-6 text-center text-xs text-mist">
          Already a member?{" "}
          <Link to="/login" className="font-semibold text-ice hover:underline">
            Sign in here
          </Link>
        </p>
      </div>
    </>
  );
}
