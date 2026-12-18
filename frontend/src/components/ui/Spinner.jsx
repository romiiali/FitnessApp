export default function Spinner({ label = "Loading", className = "" }) {
  return (
    <div role="status" className={`flex items-center justify-center gap-3 p-10 text-sm text-slate-600 dark:text-slate-300 ${className}`}>
      <span
        aria-hidden="true"
        className="h-6 w-6 animate-spin rounded-full border-2 border-sky-200 border-t-brand motion-reduce:animate-none dark:border-slate-700 dark:border-t-ice"
      />
      {label}…
    </div>
  );
}
