import { Link } from "react-router-dom";

export default function PricingCard({ plan, className = "" }) {
  const isViolet = plan.accent === "violet";
  const checkColor = isViolet ? "text-violet-600 dark:text-violet-400" : "text-brand dark:text-ice";

  return (
    <article
      className={`relative flex flex-col justify-between rounded-3xl p-6 transition-all sm:p-8 ${
        plan.popular
          ? "mt-4 border-2 border-sky-600 bg-white shadow-xl shadow-sky-200/60 dark:border-ice dark:bg-slate-900 dark:shadow-none md:mt-0 md:-translate-y-4"
          : "glass-card hover:shadow-lg"
      } ${className}`}
    >
      {plan.popular && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-white shadow-md">
          Most Popular
        </span>
      )}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <span className={`text-xs font-semibold uppercase tracking-wider ${isViolet ? "text-violet-600 dark:text-violet-400" : plan.popular ? "font-bold text-brand dark:text-ice" : "text-slate-600 dark:text-slate-400"}`}>
            {plan.tier}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
              isViolet
                ? "bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300"
                : plan.popular
                  ? "bg-sky-100 font-bold text-brand dark:bg-slate-800 dark:text-ice"
                  : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            {plan.tag}
          </span>
        </div>
        <h3 className="font-headline text-2xl font-bold">{plan.name}</h3>
        <p className="mb-6 mt-1 text-xs text-slate-600 dark:text-slate-300">{plan.text}</p>
        <p className="mb-8 flex items-baseline gap-1">
          <span className={`font-headline ${plan.popular ? "text-5xl font-black" : "text-4xl font-extrabold"}`}>${plan.price}</span>
          <span className="text-sm text-slate-600 dark:text-slate-400">
            <span className="sr-only">per</span>/month
          </span>
        </p>
        <ul className="mb-8 flex flex-col gap-3 text-sm text-slate-600 dark:text-slate-300">
          {plan.features.map((feature) => (
            <li key={feature.text} className={`flex items-center gap-2 ${plan.popular ? "font-medium text-slate-800 dark:text-slate-100" : ""}`}>
              <span aria-hidden="true" className={`material-symbols-outlined text-base ${feature.included ? checkColor : ""}`}>
                {feature.included ? "check_circle" : "block"}
              </span>
              <span className={feature.included ? "" : "line-through decoration-slate-400"}>{feature.text}</span>
              {!feature.included && <span className="sr-only">(not included)</span>}
            </li>
          ))}
        </ul>
      </div>
      <Link
        to={plan.to}
        aria-label={`${plan.cta}: ${plan.name} membership`}
        className={`w-full rounded-full text-center text-xs uppercase tracking-wider transition-colors ${
          plan.popular
            ? "bg-brand py-4 font-bold text-white shadow-lg shadow-sky-300/50 hover:bg-brand-strong dark:shadow-none"
            : "border border-sky-200 bg-sky-50 py-3.5 font-semibold text-brand hover:bg-sky-100 dark:border-slate-700 dark:bg-slate-800 dark:text-ice dark:hover:bg-slate-700"
        }`}
      >
        {plan.cta}
      </Link>
    </article>
  );
}
