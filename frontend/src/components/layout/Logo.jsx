import { Link } from "react-router-dom";

export default function Logo({ variant = "light", tagline = "Glacier Performance", to = "/", className = "" }) {
  const isNight = variant === "night";

  return (
    <Link to={to} className={`group flex items-center gap-2.5 ${className}`} aria-label="Fit 99 home">
      <span
        aria-hidden="true"
        className={
          isNight
            ? "flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-ice via-ice-strong to-sky-600 font-headline text-xl font-black text-ink shadow-lg shadow-ice/20 transition-transform group-hover:scale-105"
            : "flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-sky-700 to-sky-600 text-lg font-black tracking-tight text-white shadow-md shadow-sky-400/30"
        }
      >
        99
      </span>
      <span aria-hidden="true" className="flex flex-col">
        <span
          className={`flex items-center gap-1 font-headline text-lg font-extrabold leading-tight tracking-tight ${
            isNight ? "text-white" : "text-slate-900 dark:text-white"
          }`}
        >
          FIT <span className={isNight ? "text-ice" : "text-brand dark:text-ice"}>99</span>
        </span>
        <span
          className={`text-[9px] font-bold uppercase tracking-widest ${
            isNight ? "text-mist" : "text-brand dark:text-ice"
          }`}
        >
          {tagline}
        </span>
      </span>
    </Link>
  );
}
