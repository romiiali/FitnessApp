import { Link } from "react-router-dom";
import Icon from "../ui/Icon";

// items: [{ label, to? }] - the last item is the current page
export default function Breadcrumbs({ items, className = "" }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {item.to && !isLast ? (
                <Link to={item.to} className="font-medium underline-offset-2 hover:text-sky-700 hover:underline dark:hover:text-ice">{item.label}</Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className={isLast ? "font-semibold text-slate-800 dark:text-slate-100" : "font-medium"}>
                  {item.label}
                </span>
              )}
              {!isLast && <Icon name="chevron_right" className="text-[14px]" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
