import { NavLink } from "react-router-dom";
import { AUTH_LINKS } from "../../constants/navLinks";

export default function AuthTabs({ className = "" }) {
  const tabClass = ({ isActive }) =>
    `rounded-lg px-5 py-2 text-center font-headline text-xs transition-all ${
      isActive ? "bg-ice font-bold text-ink shadow-sm" : "font-semibold text-mist hover:text-white"
    }`;

  return (
    <nav aria-label="Account" className={`grid grid-cols-2 rounded-xl border border-night-line bg-night/80 p-1 ${className}`}>
      {AUTH_LINKS.map((link) => (
        <NavLink key={link.to} to={link.to} className={tabClass}>
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}
