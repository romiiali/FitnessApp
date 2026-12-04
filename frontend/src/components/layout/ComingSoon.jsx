import { Link } from "react-router-dom";
import usePageTitle from "../../hooks/usePageTitle";

export default function ComingSoon({ title, owner, prototype }) {
  usePageTitle(title);

  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
      <div className="glass-card space-y-4 rounded-2xl p-8 text-center">
        <span aria-hidden="true" className="material-symbols-outlined text-4xl text-brand dark:text-ice">construction</span>
        <h1 className="font-headline text-3xl font-extrabold tracking-tight">{title}</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          This page is being migrated to React by {owner}. The Phase 2 version is in{" "}
          <code className="rounded bg-sky-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">
            docs/phase2-static-prototype/{prototype}
          </code>
          .
        </p>
        <Link to="/" className="inline-flex items-center gap-1 text-sm font-bold text-brand hover:underline dark:text-ice">
          Back to home
          <span aria-hidden="true" className="material-symbols-outlined text-base">arrow_forward</span>
        </Link>
      </div>
    </section>
  );
}
