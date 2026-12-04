export default function TelemetryPanel({ telemetry }) {
  const { biometrics, loadZone, turnstile } = telemetry;
  const tallest = Math.max(...biometrics.bars);
  const tile = "h-full rounded-xl border border-sky-100 bg-sky-50/70 p-5 text-left dark:border-slate-700 dark:bg-slate-800/60";
  const dotColors = ["bg-sky-500", "bg-cyan-500", "bg-indigo-500"];

  return (
    <div role="group" aria-label="Live training preview" className="frosted-glass w-full rounded-2xl p-5 sm:p-7">
      <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-12">
        <div className={`${tile} flex flex-col justify-between md:col-span-4`}>
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-brand dark:text-ice">{biometrics.label}</span>
            <span className="rounded-full bg-sky-100 px-2 py-0.5 font-mono text-[10px] font-bold text-brand dark:bg-slate-700 dark:text-ice">
              {biometrics.sync}
            </span>
          </div>
          <div>
            <p className="mb-1 font-headline text-2xl font-bold tracking-tight">{biometrics.title}</p>
            <p className="text-xs text-slate-600 dark:text-slate-300">{biometrics.text}</p>
          </div>
          <div role="img" aria-label="Weekly training volume trend, peaking mid-week" className="mt-4 flex h-12 items-end justify-between gap-1.5 pt-3">
            {biometrics.bars.map((bar, index) => (
              <span
                key={index}
                className={`w-full rounded-t ${bar === tallest ? "bg-sky-600 shadow-sm" : "bg-sky-300 dark:bg-sky-700"}`}
                style={{ height: `${(bar / tallest) * 100}%` }}
              />
            ))}
          </div>
        </div>

        <div className={`${tile} flex flex-col justify-between md:col-span-5`}>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">{loadZone.label}</span>
              <p className="mt-0.5 font-headline text-lg font-bold">
                Threshold {loadZone.value}{" "}
                <span className="text-xs font-normal text-slate-600 dark:text-slate-400">/ {loadZone.max.toFixed(1)}</span>
              </p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-100 text-cyan-700 dark:bg-cyan-900/50 dark:text-cyan-300">
              <span aria-hidden="true" className="material-symbols-outlined text-xl">{loadZone.icon}</span>
            </span>
          </div>
          <div className="my-3">
            <div className="mb-1 flex justify-between font-mono text-xs">
              <span className="text-slate-600 dark:text-slate-400">{loadZone.burnLabel}</span>
              <span className="font-bold text-brand dark:text-ice">{loadZone.burnValue}</span>
            </div>
            <div
              role="progressbar"
              aria-label={loadZone.burnLabel}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={loadZone.burnPercent}
              className="h-2 w-full overflow-hidden rounded-full bg-sky-200 dark:bg-slate-700"
            >
              <div className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-500" style={{ width: `${loadZone.burnPercent}%` }} />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-slate-600 dark:text-slate-400">
            {loadZone.stats.map((stat, index) => (
              <span key={stat.label} className="flex items-center gap-1">
                <span aria-hidden="true" className={`h-2 w-2 rounded-full ${dotColors[index % dotColors.length]}`} />
                {stat.label}: {stat.value}
              </span>
            ))}
          </div>
        </div>

        <div className="flex h-full flex-col justify-between rounded-xl border border-sky-200 bg-gradient-to-br from-sky-100/90 to-sky-50 p-5 text-left dark:border-slate-700 dark:from-slate-800 dark:to-slate-800/60 md:col-span-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-brand dark:text-ice">{turnstile.label}</span>
            <span aria-hidden="true" className="material-symbols-outlined text-xl text-brand dark:text-ice">contactless</span>
          </div>
          <div className="my-2">
            <p className="font-headline text-3xl font-extrabold tracking-tight">{turnstile.status}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">{turnstile.branch}</p>
          </div>
          <div className="flex items-center justify-between pt-2">
            <span className="font-mono text-xs text-slate-600 dark:text-slate-400">{turnstile.gate}</span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {turnstile.flow}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
