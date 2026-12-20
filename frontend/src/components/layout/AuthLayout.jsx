import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import PageLoader from "../ui/PageLoader";
import Footer from "./Footer";
import Navbar from "./Navbar";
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

      <Navbar />

      <main
        id="main"
        tabIndex={-1}
        className="relative flex w-full flex-grow items-center justify-center px-4 pb-10 pt-24 focus:outline-none sm:px-6 lg:px-8 lg:pb-14 lg:pt-28"
      >
        <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
          <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
        </div>
      </main>

      <Footer variant="night" className="relative" />
    </div>
  );
}
