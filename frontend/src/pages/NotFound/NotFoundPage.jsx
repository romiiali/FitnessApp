import { Link } from "react-router-dom";
import usePageTitle from "../../hooks/usePageTitle";

export default function NotFoundPage() {
  usePageTitle("Page not found");

  return (
    <section className="mx-auto max-w-2xl px-4 py-12 text-center sm:px-6">
      <p className="font-headline text-7xl font-black text-brand dark:text-ice">404</p>
      <h1 className="mt-4 font-headline text-3xl font-extrabold tracking-tight">This page skipped leg day</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        The address you opened does not exist. Check the link or go back to a known page.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link to="/" className="rounded-full bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-strong">
          Go to home
        </Link>
        <Link
          to="/dashboard"
          className="rounded-full border border-sky-200 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          Open dashboard
        </Link>
      </div>
    </section>
  );
}
