import { useParams } from "react-router-dom";
import PageContainer from "../../components/layout/PageContainer";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import useFetch from "../../hooks/useFetch";
import usePageTitle from "../../hooks/usePageTitle";
import { getProgram } from "../../services/programService";
import { DetailSkeleton } from "../ExerciseDetail/ExerciseDetailPage";
import ExerciseSequenceCard from "../ExerciseDetail/ExerciseSequenceCard";
import NotFoundCard from "../ExerciseDetail/NotFoundCard";
import RoutineHeader from "../ExerciseDetail/RoutineHeader";

// /programs/:id — a curated program and its exercise sequence.
export default function ProgramDetailPage() {
  const { id } = useParams();
  const { data: program, loading, error, refetch } = useFetch((signal) => getProgram(id, { signal }), [id]);
  usePageTitle(program?.title || (error?.status === 404 ? "Program not found" : "Program"));

  if (loading) return <DetailSkeleton />;
  if (error?.status === 404) {
    return <NotFoundCard message="We couldn't find that program." />;
  }
  if (error) {
    return (
      <PageContainer>
        <ErrorState message={error.message} onRetry={refetch} />
      </PageContainer>
    );
  }

  return (
    <PageContainer className="space-y-8">
      <RoutineHeader routine={program} />
      {program.sequence?.length ? (
        <ol className="space-y-4" aria-label="Exercise sequence">
          {program.sequence.map((step, i) => (
            <ExerciseSequenceCard key={step.exerciseId} step={step} index={i} />
          ))}
        </ol>
      ) : (
        <EmptyState icon="event_note" message="The full sequence for this program is coming soon." />
      )}
    </PageContainer>
  );
}
