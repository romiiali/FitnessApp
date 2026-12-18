import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { AUTH_LINKS, GATE_LINK, NAV_LINKS } from "../../constants/navLinks";
import { useAuth } from "../../context/AuthContext";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function MobileDrawer({ id, open, onClose, isDark, onToggleTheme, onLogout }) {
  const { user } = useAuth();
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const focusTimer = setTimeout(() => closeRef.current?.focus(), 50);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const items = panelRef.current.querySelectorAll(FOCUSABLE);
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
      isActive
        ? "bg-brand text-white shadow-sm"
        : "text-slate-700 hover:bg-sky-100/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
    }`;

  return (
    <div className={`xl:hidden ${open ? "" : "pointer-events-none"}`}>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-[55] bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        id={id}
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`fixed inset-y-0 right-0 z-[60] flex w-80 max-w-[85vw] flex-col border-l border-sky-200/70 bg-white shadow-2xl duration-300 dark:border-slate-700 dark:bg-slate-900 ${
          open ? "visible translate-x-0 transition-transform" : "invisible translate-x-full transition-[transform,visibility]"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-sky-100 px-4 dark:border-slate-800">
          <span className="font-headline text-sm font-bold uppercase tracking-widest text-brand dark:text-ice">Menu</span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-full p-2 text-slate-600 hover:bg-sky-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        <nav aria-label="Primary (mobile)" className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end className={linkClass} onClick={onClose}>
                  <span aria-hidden="true" className="material-symbols-outlined text-[20px]">{link.icon}</span>
                  <span>{link.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-3 border-t border-sky-100 p-4 dark:border-slate-800">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            className="flex w-full items-center justify-between rounded-xl border border-sky-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-sky-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <span className="flex items-center gap-3">
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
                {isDark ? "dark_mode" : "light_mode"}
              </span>
              Dark mode
            </span>
            <span className="text-xs font-bold uppercase text-brand dark:text-ice">{isDark ? "On" : "Off"}</span>
          </button>
          <NavLink
            to={GATE_LINK.to}
            onClick={onClose}
            className="flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-bold text-white hover:bg-brand-strong"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[18px]">{GATE_LINK.icon}</span>
            {GATE_LINK.label}
          </NavLink>
          {user ? (
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Signed in as <strong className="text-slate-900 dark:text-white">{user.name}</strong>
              </p>
              <button
                type="button"
                onClick={onLogout}
                className="flex shrink-0 items-center gap-1.5 rounded-xl border border-sky-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-sky-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">logout</span>
                Log out
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {AUTH_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={onClose}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-sky-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-sky-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-[18px]">{link.icon}</span>
                  {link.label}
                </NavLink>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
