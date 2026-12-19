import IconButton from "../../components/ui/IconButton";

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2">
      <IconButton icon="chevron_left" label="Previous page" disabled={page === 1} onClick={() => onChange(page - 1)} />
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`Page ${n}`}
          aria-current={n === page ? "page" : undefined}
          onClick={() => onChange(n)}
          className={`h-9 w-9 rounded-lg text-xs font-bold transition ${
            n === page
              ? "bg-sky-700 text-white"
              : "border border-sky-200 bg-white text-slate-600 hover:bg-sky-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          }`}
        >
          {n}
        </button>
      ))}
      <IconButton icon="chevron_right" label="Next page" disabled={page === totalPages} onClick={() => onChange(page + 1)} />
    </nav>
  );
}
