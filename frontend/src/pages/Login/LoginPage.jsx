import { useLocation } from "react-router-dom";
import AuthTabs from "../../components/layout/AuthTabs";
import usePageTitle from "../../hooks/usePageTitle";
import { formatPhone } from "../../utils/format";
import AuthIntro from "./AuthIntro";
import LoginForm from "./LoginForm";
import SecurityBadge from "./SecurityBadge";

export default function LoginPage() {
  usePageTitle("Member Sign In");
  const { state } = useLocation();
  const newMember = state?.registeredName;

  return (
    <>
      <AuthIntro
        id="login-title"
        icon="lock"
        badge="Fit 99 Glacier Access Gateway • Cairo Nodes"
        title="Member Sign In & Gate Entry"
        text="Authenticate to unlock performance telemetry, schedule reservations, and trigger contactless turnstiles."
      />

      <div className="relative w-full space-y-6 overflow-hidden rounded-3xl border border-night-line bg-night-card/90 p-6 shadow-2xl backdrop-blur-2xl sm:p-8">
        <div className="flex items-center justify-between gap-3 border-b border-night-line/60 pb-2">
          <AuthTabs />
          <span className="flex items-center gap-1 text-xs font-semibold text-ice">
            <span aria-hidden="true" className="material-symbols-outlined text-sm">contactless</span>
            <span>NFC Ready</span>
          </span>
        </div>

        {state?.from && !newMember && (
          <p role="status" className="flex items-start gap-2 rounded-xl border border-ice/30 bg-ice/10 px-4 py-3 text-sm text-ice-soft">
            <span aria-hidden="true" className="material-symbols-outlined text-[20px]">lock</span>
            <span>Please sign in to open that page. You will go straight back to it.</span>
          </p>
        )}

        {newMember && (
          <p role="status" className="flex items-start gap-2 rounded-xl border border-emerald-400/40 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
            <span aria-hidden="true" className="material-symbols-outlined text-[20px]">task_alt</span>
            <span>
              Welcome, <strong>{newMember}</strong>. Your pass is ready. Sign in with the passcode you just chose.
            </span>
          </p>
        )}

        <SecurityBadge text="256-bit TLS encrypted gate tokens" tag="Active" />
        <LoginForm initialPhone={state?.phone ? formatPhone(state.phone) : ""} />
      </div>
    </>
  );
}
