export default function StatsStrip({ stats }) {
  return (
    <section aria-labelledby="metrics-title" className="w-full px-4 py-4 sm:px-6 lg:px-8">
      <h2 id="metrics-title" className="sr-only">Live club metrics</h2>
      <div className="glass-card mx-auto max-w-7xl rounded-2xl p-6">
        <dl className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center justify-center">
              <dt className="order-2 mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300 sm:text-sm">{stat.label}</dt>
              <dd className="order-1">
                {stat.live ? (
                  <span className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-brand dark:bg-slate-800 dark:text-ice">
                    <span aria-hidden="true" className="h-2 w-2 animate-ping rounded-full bg-sky-500" />
                    {stat.value} CAPACITY
                  </span>
                ) : (
                  <span className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">
                    {stat.value}
                    <span className="text-2xl font-black text-brand dark:text-ice">{stat.suffix}</span>
                  </span>
                )}
              </dd>
              <dd className="order-3 font-mono text-[11px] text-brand dark:text-ice">{stat.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
