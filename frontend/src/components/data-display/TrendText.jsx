const tones = {
  emerald: "text-emerald-600",
  sky: "text-sky-700",
  rose: "text-rose-600",
  slate: "text-slate-500",
};

export default function TrendText({ children, tone = "emerald", className = "" }) {
  return (
    <span className={`block text-[10px] font-semibold ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
