import Card from "../ui/Card";
import Icon from "../ui/Icon";
import Breadcrumbs from "./Breadcrumbs";

export default function PageHeader({ title, subtitle, eyebrow, icon, breadcrumbs, actions, children, className = "" }) {
  return (
    <Card as="header" padding="lg" className={className}>
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="space-y-2">
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
          {eyebrow && (
            <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-ice">
              {icon && <Icon name={icon} className="text-base" />}
              {eyebrow}
            </span>
          )}
          <h1 className="font-headline text-2xl font-extrabold tracking-tight text-slate-900 lg:text-3xl dark:text-white">{title}</h1>
          {subtitle && <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-300">{subtitle}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
      </div>
      {children && <div className="mt-6">{children}</div>}
    </Card>
  );
}
