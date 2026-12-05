export default function RestTimer({ secondsLeft, onSkip }) {
  if (secondsLeft <= 0) return null;

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div
      role="timer"
      className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3"
    >
      <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
        <span aria-hidden="true" className="material-symbols-outlined text-lg">timer</span>
        Rest: {minutes}:{seconds}
      </div>
      <button
        type="button"
        onClick={onSkip}
        className="rounded-lg border border-emerald-300 bg-white px-3 py-1 text-xs font-bold text-emerald-700 hover:bg-emerald-100"
      >
        Skip Rest
      </button>
    </div>
  );
}