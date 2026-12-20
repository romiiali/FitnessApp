import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import PageLoader from "../ui/PageLoader";
import Footer from "./Footer";
import Navbar from "./Navbar";
import SkipLink from "./SkipLink";

export default function AppLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-[#f0f7fc] via-[#e8f3fa] to-[#f4f9fd] text-slate-900 selection:bg-sky-200 selection:text-sky-950 dark:from-slate-950 dark:via-[#0b1424] dark:to-slate-950 dark:text-slate-100">
      <SkipLink />
      <Navbar />
      <main id="main" tabIndex={-1} className="w-full flex-1 pb-16 pt-24 focus:outline-none">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
