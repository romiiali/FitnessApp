import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function initialsOf(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function UserChip({ className = "" }) {
  const { user } = useAuth();

  if (!user) {
    return (
      <Link
        to="/login"
        className={`flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-brand-strong ${className}`}
      >
        <span aria-hidden="true" className="material-symbols-outlined text-[16px]">login</span>
        Sign In
      </Link>
    );
  }

  return (
    <Link to="/profile" className={`group flex items-center gap-2 pl-1 ${className}`}>
      <span
        aria-hidden="true"
        className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-sky-600 to-sky-800 text-xs font-bold text-white shadow-sm"
      >
        {initialsOf(user.name)}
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
