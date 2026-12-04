import { Link } from "react-router-dom";

const TONES = {
  sky: "bg-sky-100 text-brand dark:bg-sky-900/50 dark:text-ice",
  cyan: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/50 dark:text-cyan-300",
};

export default function FeatureCard({ icon, tone = "sky", title, text, linkText, to, className = "" }) {
  return (
    <article className={`glass-card space-y-4 rounded-2xl p-7 ${className}`}>
      <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${TONES[tone] || TONES.sky}`}>
        <span aria-hidden="true" className="material-symbols-outlined text-2xl">{icon}</span>
      </span>
      <h3 className="font-headline text-xl font-bold">{title}</h3>
      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">{text}</p>
      <Link to={to} className="inline-flex items-center gap-1 text-xs font-bold text-brand hover:underline dark:text-ice">
        <span>{linkText}</span>
        <span aria-hidden="true" className="material-symbols-outlined text-sm">arrow_forward</span>
      </Link>
    </article>
  );
}
