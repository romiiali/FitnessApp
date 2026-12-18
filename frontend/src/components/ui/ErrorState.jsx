export default function ErrorState({ message, onRetry, className = "" }) {
  return (
    <div
      role="alert"
      className={`flex flex-col items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center text-rose-900 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-100 ${className}`}
    >
      <span aria-hidden="true" className="material-symbols-outlined text-4xl">cloud_off</span>
      <p className="text-sm font-medium">{message || "Something went wrong while loading."}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-xl bg-rose-700 px-4 py-2 text-xs font-bold text-white hover:bg-rose-800"
        >
          Retry
        </button>
      )}
    </div>
  );
}
