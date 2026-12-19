import Icon from "../../components/ui/Icon";

export default function SafetyTips({ tips }) {
  return (
    <section aria-labelledby="safety-title" className="rounded-2xl border border-amber-200 bg-amber-50/80 p-6 dark:border-amber-800 dark:bg-amber-950/40">
      <h2 id="safety-title" className="flex items-center gap-2 font-headline text-lg font-bold text-amber-800 dark:text-amber-200">
        <Icon name="health_and_safety" />
        Safety tips
      </h2>
      <ul className="mt-3 space-y-2 text-sm text-amber-900 dark:text-amber-100">
        {tips.map((tip, i) => (
          <li key={`${i}-${tip}`} className="flex gap-2">
            <Icon name="warning" className="text-base text-amber-600 dark:text-amber-400" />
            {tip}
          </li>
        ))}
      </ul>
    </section>
  );
}
