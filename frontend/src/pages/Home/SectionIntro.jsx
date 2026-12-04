export default function SectionIntro({ id, eyebrow, title, align = "left", children }) {
  return (
    <div className={align === "center" ? "mx-auto mb-14 max-w-3xl text-center" : ""}>
      <span className="text-xs font-bold uppercase tracking-widest text-brand dark:text-ice">{eyebrow}</span>
      <h2 id={id} className="mt-1 font-headline text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {children}
    </div>
  );
}
