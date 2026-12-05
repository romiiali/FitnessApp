import Icon from "./Icon";

const tones = {
  sky: "border-sky-200 bg-sky-100 text-sky-700",
  emerald: "border-emerald-200 bg-emerald-100 text-emerald-700",
  amber: "border-amber-200 bg-amber-50 text-amber-700",
  rose: "border-rose-200 bg-rose-100 text-rose-700",
  violet: "border-violet-200 bg-violet-100 text-violet-700",
  slate: "border-slate-200 bg-slate-100 text-slate-700",
};

export default function Badge({ tone = "sky", icon, className = "", children }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${tones[tone]} ${className}`}>
      {icon && <Icon name={icon} className="text-sm" />}
      {children}
    </span>
  );
}
