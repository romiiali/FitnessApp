import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import TelemetryPanel from "./TelemetryPanel";

// Signed-out visitors are sent to Register instead of a page they cannot open yet.
const SIGNED_OUT_CTA = { label: "Claim Your Free Pass", to: "/register", icon: "badge" };

export default function HeroSection({ hero, telemetry }) {
  const { user } = useAuth();
  const primaryCta = user ? hero.primaryCta : SIGNED_OUT_CTA;
  return (
    <section aria-labelledby="hero-title" className="relative w-full overflow-hidden px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
        <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-1.5 shadow-sm backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/80">
          <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-sky-500" />
          <span className="text-xs font-bold uppercase tracking-widest text-brand dark:text-ice">{hero.badge}</span>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">|</span>
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{hero.badgeNote}</span>
        </div>

        <h1 id="hero-title" className="mb-6 max-w-5xl font-headline text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl md:text-7xl">
          {hero.titleTop} <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-sky-700 via-sky-600 to-cyan-700 bg-clip-text text-transparent dark:from-sky-300 dark:via-sky-400 dark:to-cyan-300">
            {hero.titleHighlight}
          </span>
        </h1>

        <p className="mb-10 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">{hero.text}</p>

        <div className="mb-12 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row">
          <Link
            to={primaryCta.to}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-brand px-8 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-brand-strong sm:w-auto"
          >
            <span>{primaryCta.label}</span>
            <span aria-hidden="true" className="material-symbols-outlined text-lg">{primaryCta.icon}</span>
          </Link>
          <Link
            to={hero.secondaryCta.to}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-sky-200 bg-white px-7 py-3.5 text-sm font-bold text-slate-800 shadow-sm transition-all hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 sm:w-auto"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-lg text-brand dark:text-ice">{hero.secondaryCta.icon}</span>
            <span>{hero.secondaryCta.label}</span>
          </Link>
        </div>

        <TelemetryPanel telemetry={telemetry} />
      </div>
    </section>
  );
}
