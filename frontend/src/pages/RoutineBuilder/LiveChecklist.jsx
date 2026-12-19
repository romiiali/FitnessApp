// One checkbox for every planned set. Finish workout saves the checked ones.
export default function LiveChecklist({ rows, done, startedAt, finishing, onToggle, onFinish, onDiscard }) {
  const total = rows.reduce((sum, row) => sum + Number(row.sets), 0);
  const completed = Object.keys(done).length;
  const startedText = startedAt
    ? new Date(startedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : null;

  return (
    <section
      id="live-session"
      className="space-y-4 rounded-2xl border border-sky-200/70 bg-white/85 p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-headline text-sm font-bold uppercase tracking-wider text-sky-700">
            Live session
          </h2>
          <p className="text-xs text-slate-500">
            {startedText ? `Started at ${startedText} · ` : "Tick a set to start the clock · "}
            {completed} of {total} sets done
          </p>
        </div>
        <div className="flex gap-2">
          {startedAt && (
            <button
              type="button"
              onClick={onDiscard}
              disabled={finishing}
              className="min-h-[44px] rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-60"
            >
              Discard session
            </button>
          )}
          <button
            type="button"
            onClick={onFinish}
            disabled={finishing || completed === 0}
            className="min-h-[44px] rounded-xl bg-sky-700 px-5 text-xs font-bold text-white hover:bg-sky-800 disabled:opacity-60"
          >
            {finishing ? "Saving…" : "Finish workout"}
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {rows.map((row) => (
          <div key={row.id}>
            <p className="mb-1 text-xs font-semibold text-slate-800">{row.name}</p>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: Number(row.sets) }, (_, index) => {
                const number = index + 1;
                const key = `${row.id}-${number}`;
                return (
                  <label
                    key={key}
                    className="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-sky-200 bg-sky-50/60 px-3 text-xs font-medium text-slate-700"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(done[key])}
                      onChange={() => onToggle(row, number)}
                      aria-label={`Set ${number} of ${row.name}`}
                      className="h-5 w-5"
                    />
                    Set {number}
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-slate-500">
        Calories are estimated (6 MET × body weight × hours). Skipped sets are not counted.
      </p>
    </section>
  );
}