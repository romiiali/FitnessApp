import Card from "../../components/ui/Card";
import { activeRoutine } from "../../data/programs";
import { personalRecords } from "../../data/user";

export default function HistoryPanel({ exercise }) {
  const inRoutine = activeRoutine.sequence.some((s) => s.exerciseId === exercise.id);
  const firstWord = exercise.name.split(" ").pop().toLowerCase();
  const pr = personalRecords.find((r) => r.exercise.toLowerCase().includes(firstWord));

  const rows = [
    { label: "Last performed", value: inRoutine ? activeRoutine.lastPerformed : "Not logged yet" },
    { label: "Working load", value: exercise.defaults.load },
    { label: "Personal record", value: pr ? pr.record : "—" },
  ];

  return (
    <Card as="section" aria-labelledby="history-title">
      <h2 id="history-title" className="font-headline text-lg font-bold text-slate-900">Your history</h2>
      <dl className="mt-4 divide-y divide-sky-100 text-sm">
        {rows.map((r) => (
          <div key={r.label} className="flex justify-between py-2.5">
            <dt className="text-slate-600">{r.label}</dt>
            <dd className="font-bold text-slate-900">{r.value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
