import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import Logo from "./Logo";
import SkipLink from "./SkipLink";

export default function AuthLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="theme-night relative flex min-h-screen flex-col overflow-x-hidden bg-night font-sans text-frost selection:bg-ice/30 selection:text-ice">
      <SkipLink className="focus:bg-ice focus:text-ink" />

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-48 left-1/4 h-[550px] w-[750px] rounded-full bg-gradient-to-br from-ice/10 via-sky-600/5 to-transparent blur-[140px]" />
        <div className="absolute -right-32 top-1/2 h-[600px] w-[600px] rounded-full bg-gradient-to-tr from-ice-strong/10 via-[#0e4d6e]/20 to-transparent blur-[160px]" />
        <div className="absolute -bottom-40 left-10 h-[500px] w-[500px] rounded-full bg-gradient-to-r from-ice/5 to-transparent blur-[130px]" />
      </div>

      <header className="sticky top-0 z-50 w-full border-b border-night-line/50 bg-night-header/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo variant="night" tagline="Glacier Gate Protocol" />
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-night-line bg-night-card px-3 py-1 text-xs font-bold text-ice sm:flex">
              <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-ice" />
              Turnstiles Online
            </span>
            <Link
              to="/dashboard"
              className="flex items-center gap-1.5 rounded-full bg-ice px-3.5 py-1.5 text-xs font-bold text-ink transition-colors hover:bg-ice-strong"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[16px]">dashboard</span>
              <span>Dashboard</span>
            </Link>
          </div>
        </div>
      </header>

      <main
        id="main"
        tabIndex={-1}
        className="relative flex w-full flex-grow items-center justify-center px-4 py-10 focus:outline-none sm:px-6 lg:px-8 lg:py-14"
      >
        <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
          <Outlet />
        </div>
      </main>

      <Footer variant="night" className="relative" />
    </div>
  );
}
