import { Link } from "react-router-dom";
import Badge from "../../components/ui/Badge";
import DataTable from "../../components/ui/DataTable";
import EmptyState from "../../components/ui/EmptyState";

const difficultyTones = { Beginner: "emerald", Intermediate: "sky", Advanced: "violet", "All Levels": "slate" };

const columns = [
  { key: "name", header: "Movement", render: (ex) => <span className="font-bold text-slate-900">{ex.name}</span> },
  { key: "target", header: "Primary Target" },
  { key: "equipmentDetail", header: "Equipment" },
  { key: "difficulty", header: "Difficulty", render: (ex) => <Badge tone={difficultyTones[ex.difficulty]}>{ex.difficulty}</Badge> },
  {
    key: "action",
    header: "Action",
    align: "right",
    render: (ex) => (
      <Link to={`/exercises/${ex.id}`} className="font-semibold text-sky-700 hover:underline">
        View<span className="sr-only"> {ex.name}</span>
      </Link>
    ),
  },
];

export default function ExerciseGrid({ exercises }) {
  if (exercises.length === 0) {
    return <EmptyState icon="search_off" message="No exercises match your search. Try clearing a filter." />;
  }
  return <DataTable columns={columns} rows={exercises} caption="Exercise bank" />;
}
