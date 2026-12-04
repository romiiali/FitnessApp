import { Link } from "react-router-dom";
import { GATE_LINK, NAV_LINKS } from "../../constants/navLinks";

export default function Footer({ variant = "light", className = "" }) {
  const isNight = variant === "night";
  const links = [...NAV_LINKS, GATE_LINK];

  return (
    <footer
      className={`w-full border-t py-6 ${
        isNight
          ? "border-night-line/60 bg-night-header"
          : "border-sky-200/70 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80"
      } ${className}`}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`flex h-6 w-6 items-center justify-center text-xs font-bold leading-none ${
              isNight ? "rounded-lg bg-ice text-ink" : "rounded-full bg-brand text-white"
            }`}
          >
            99
          </span>
          <span className={`text-xs ${isNight ? "text-mist" : "text-slate-600 dark:text-slate-400"}`}>
            © 2026 Fit 99 Performance Ecosystem. Glacier Companion Framework.
          </span>
        </div>
        <nav
          aria-label="Footer"
          className={`flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-semibold ${
            isNight ? "text-mist" : "text-slate-600 dark:text-slate-400"
          }`}
        >
          {links.map((link) => (
            <Link
              key={`${link.label}-${link.to}`}
              to={link.to}
              className={`transition-colors ${isNight ? "hover:text-white" : "hover:text-brand dark:hover:text-ice"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
