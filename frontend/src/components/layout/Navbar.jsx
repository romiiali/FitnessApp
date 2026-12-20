import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { GATE_LINK, NAV_LINKS } from "../../constants/navLinks";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import useTheme from "../../hooks/useTheme";
import Logo from "./Logo";
import MobileDrawer from "./MobileDrawer";
import QuickSearch from "./QuickSearch";
import UserChip from "./UserChip";

const DRAWER_ID = "mobile-drawer";

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const menuButtonRef = useRef(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { showToast } = useToast();

  const handleLogout = useCallback(() => {
    logout();
    showToast("You are signed out.", "info");
    navigate("/");
  }, [logout, showToast, navigate]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Ctrl+K (Cmd+K on Mac) opens the quick search from any page; pressing it again closes it.
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  const linkClass = ({ isActive }) =>
    `rounded-full px-3 py-1.5 transition-all ${
      isActive
        ? "bg-brand text-white shadow-sm"
        : "text-slate-600 hover:bg-sky-100/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
    }`;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-sky-200/70 bg-white/95 shadow-[0_4px_20px_rgba(186,230,253,0.35)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95 dark:shadow-none">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <Logo />
            <nav aria-label="Primary" className="hidden items-center gap-1 text-xs font-semibold xl:flex">
              {NAV_LINKS.map((link) => (
                <NavLink key={link.to} to={link.to} end className={linkClass}>
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to={GATE_LINK.to}
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1.5 text-xs font-semibold text-brand transition-colors hover:bg-sky-100 dark:border-slate-700 dark:bg-slate-800 dark:text-ice dark:hover:bg-slate-700 sm:flex"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[16px]">{GATE_LINK.icon}</span>
              <span>{GATE_LINK.label}</span>
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Quick search (Ctrl+K)"
              aria-keyshortcuts="Control+K"
              title="Quick search (Ctrl+K)"
              className="flex items-center gap-1.5 rounded-full p-2 text-slate-600 transition-colors hover:bg-sky-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">search</span>
              <kbd aria-hidden="true" className="hidden rounded border border-slate-200 px-1 text-[10px] font-semibold text-slate-500 dark:border-slate-600 dark:text-slate-400 2xl:inline">Ctrl K</kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={isDark}
              aria-label="Dark mode"
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="rounded-full p-2 text-slate-600 transition-colors hover:bg-sky-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
                {isDark ? "light_mode" : "dark_mode"}
              </span>
            </button>

            <span aria-hidden="true" className="hidden h-6 w-px bg-sky-200 dark:bg-slate-700 sm:block" />
            <UserChip />
            {user && (
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Log out"
                title="Log out"
                className="hidden rounded-full p-2 text-slate-600 transition-colors hover:bg-sky-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white sm:block"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[20px]">logout</span>
              </button>
            )}

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls={DRAWER_ID}
              aria-label="Open navigation menu"
              className="rounded-full p-2 text-slate-700 transition-colors hover:bg-sky-100 dark:text-slate-200 dark:hover:bg-slate-800 xl:hidden"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[24px]">menu</span>
            </button>
          </div>
        </div>
      </header>
      <MobileDrawer
        id={DRAWER_ID}
        open={drawerOpen}
        onClose={closeDrawer}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onLogout={handleLogout}
      />
      <QuickSearch open={searchOpen} onClose={closeSearch} onLogout={handleLogout} />
    </>
  );
}
