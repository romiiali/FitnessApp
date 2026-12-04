export default function AuthIntro({ id, icon, badge, title, text }) {
  return (
    <div className="mx-auto mb-6 max-w-xl text-center">
      <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-night-line bg-night-card px-3 py-1 text-xs font-semibold text-ice">
        <span aria-hidden="true" className="material-symbols-outlined text-[15px]">{icon}</span>
        <span>{badge}</span>
      </span>
      <h1 id={id} className="font-headline text-3xl font-black tracking-tight text-white sm:text-4xl">
        {title}
      </h1>
      <p className="mt-1.5 text-xs text-mist sm:text-sm">{text}</p>
    </div>
  );
}
