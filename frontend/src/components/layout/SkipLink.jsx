export default function SkipLink({ target = "main", className = "" }) {
  return (
    <a
      href={`#${target}`}
      className={`sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white ${className}`}
    >
      Skip to main content
    </a>
  );
}
