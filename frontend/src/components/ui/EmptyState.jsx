export default function EmptyState({ icon = "inbox", message, actionLabel, onAction, className = "" }) {
  return (
    <div className={`flex flex-col items-center gap-3 p-8 text-center ${className}`}>
      <span aria-hidden="true" className="material-symbols-outlined text-4xl text-sky-300 dark:text-sky-600">
        {icon}
      </span>
      <p className="text-sm text-slate-500 dark:text-slate-400">{message}</p>
      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className="min-h-[44px] rounded-xl bg-sky-700 px-4 py-2 text-xs font-bold text-white hover:bg-sky-800"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}