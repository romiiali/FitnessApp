import Card from "../../components/ui/Card";

export default function InstructionSteps({ steps }) {
  return (
    <Card as="section" aria-labelledby="steps-title">
      <h2 id="steps-title" className="font-headline text-lg font-bold text-slate-900 dark:text-white">How to perform</h2>
      <ol className="mt-4 space-y-3">
        {steps.map((step, i) => (
          <li key={`${i}-${step}`} className="flex gap-3 text-sm text-slate-700 dark:text-slate-200">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-xs font-bold text-sky-700 dark:bg-slate-800 dark:text-ice">
              {i + 1}
            </span>
            <span className="pt-1">{step}</span>
          </li>
        ))}
      </ol>
    </Card>
  );
}
