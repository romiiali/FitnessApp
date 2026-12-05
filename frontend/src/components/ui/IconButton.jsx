import Icon from "./Icon";

export default function IconButton({ icon, label, type = "button", className = "", ...rest }) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50 text-sky-700 transition hover:bg-sky-100 disabled:opacity-40 ${className}`}
      {...rest}
    >
      <Icon name={icon} className="text-[18px]" />
    </button>
  );
}
