import { Link } from "react-router-dom";
import Icon from "./Icon";

const variants = {
  primary: "bg-sky-700 text-white shadow-sm hover:bg-sky-800",
  secondary: "border border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100 dark:border-slate-600 dark:bg-slate-800 dark:text-ice dark:hover:bg-slate-700",
  ghost: "text-slate-600 hover:bg-sky-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white",
  danger: "bg-rose-600 text-white shadow-sm hover:bg-rose-700",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-xs",
  lg: "px-6 py-3 text-sm",
};

// Renders a router Link when given "to", otherwise a button
export default function Button({ variant = "primary", size = "md", icon, to, type = "button", className = "", children, ...rest }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {icon && <Icon name={icon} className="text-[18px]" />}
      {children}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
