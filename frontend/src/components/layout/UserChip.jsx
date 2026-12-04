import { Link } from "react-router-dom";
import { user } from "../../data/user";

export default function UserChip({ className = "" }) {
  return (
    <Link to="/profile" className={`group flex items-center gap-2 pl-1 ${className}`}>
      <span
        aria-hidden="true"
        className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-sky-600 to-sky-800 text-xs font-bold text-white shadow-sm"
      >
        {user.initials}
      </span>
      <span className="sr-only md:not-sr-only md:flex md:flex-col md:text-left">
        <span className="text-xs font-bold leading-tight text-slate-900 transition-colors group-hover:text-brand dark:text-white dark:group-hover:text-ice">
          {user.name}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-brand dark:text-ice">{user.tier}</span>
      </span>
    </Link>
  );
}
