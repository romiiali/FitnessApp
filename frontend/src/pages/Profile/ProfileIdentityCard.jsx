import { Link } from "react-router-dom";
import { user } from "../../data/user";

export default function ProfileIdentityCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-sky-200/70 bg-white/85 p-6 shadow-sm backdrop-blur-xl lg:p-7">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gradient-to-br from-sky-300/40 via-sky-200/20 to-transparent blur-2xl" />
      <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-sky-100 to-white font-headline text-2xl font-extrabold text-sky-700 shadow-md ring-4 ring-sky-200/80">
              {user.initials}
            </div>
            <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-sky-600 shadow-sm ring-2 ring-white">
              <span aria-hidden="true" className="material-symbols-outlined text-[13px] text-white">verified</span>
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-headline text-2xl font-bold tracking-tight text-slate-900">{user.name}</h2>
              <span className="rounded-full border border-sky-200 bg-sky-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-sky-700">
                ID #{user.id}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-700">
                <span aria-hidden="true" className="material-symbols-outlined text-[14px] text-amber-500">local_fire_department</span>
                {user.streakDays}-Day Streak
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-sky-700">
                <span aria-hidden="true" className="material-symbols-outlined text-[13px]">workspace_premium</span>
                {user.tier}
              </span>
            </div>
            <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-sky-700">
              <span aria-hidden="true" className="material-symbols-outlined text-[15px]">location_on</span>
              {user.branch} · {user.plan}
            </p>
            <span className="mt-0.5 text-xs text-slate-400">
              Enrolled {user.enrolled} · Biometrics Calibrated {user.lastCalibration}
            </span>
          </div>
        </div>

        <div className="flex w-full items-center gap-2.5 md:w-auto">
          <Link
            to="/login"
            className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-sky-200 bg-white px-5 text-xs font-semibold text-slate-700 shadow-sm transition-all hover:bg-sky-50 md:flex-initial"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[16px] text-sky-700">contactless</span>
            Cairo Gate NFC
          </Link>
          <Link
            to="/routine-builder"
            className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-sky-700 px-5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-sky-800 md:flex-initial"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[16px]">tune</span>
            Build Routine
          </Link>
        </div>
      </div>
    </div>
  );
}