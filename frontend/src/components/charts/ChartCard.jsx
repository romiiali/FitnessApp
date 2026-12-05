import Card from "../ui/Card";

// legend: [{ label, color }]
export default function ChartCard({ title, subtitle, legend, actions, children, className = "" }) {
  return (
    <Card as="section" padding="lg" className={className}>
      <div className="flex flex-col justify-between gap-4 border-b border-sky-100 pb-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-headline text-lg font-bold text-slate-900">{title}</h2>
          {subtitle && <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>}
        </div>
        {actions}
      </div>
      {legend && (
        <ul className="flex flex-wrap items-center gap-4 pt-4 text-xs font-semibold text-slate-700">
          {legend.map((item) => (
            <li key={item.label} className="flex items-center gap-1.5">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              {item.label}
            </li>
          ))}
        </ul>
      )}
      <div className="pt-4">{children}</div>
    </Card>
  );
}
