import { useNavigate, useParams } from "react-router-dom";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import Skeleton from "../../components/ui/Skeleton";
import useFetch from "../../hooks/useFetch";
import usePageTitle from "../../hooks/usePageTitle";
import { getMeal } from "../../services/mealService";
import FoodLogHeader from "./FoodLogHeader";
import MealEditor from "./MealEditor";

// Two routes use this page:
//   /food-log            -> new meal (POST)
//   /food-log/:id/edit   -> load the meal, pre-fill the form, save with PATCH
export default function FoodLogPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  usePageTitle(id ? "Edit Meal" : "Log Food");

  const { data: meal, loading, error, refetch } = useFetch(
    (signal) => (id ? getMeal(id, { signal }) : Promise.resolve(null)),
    [id]
  );

  // Only show the editor once the loaded meal matches the id in the URL.
  const ready = !id || (meal && String(meal.id) === String(id));

  let content;
  if (id && error?.status === 404) {
    content = (
      <div className="glass-card rounded-2xl">
        <EmptyState
          icon="no_meals"
          message="We could not find that meal. It may have been deleted."
          actionLabel="Log a new meal"
          onAction={() => navigate("/food-log")}
        />
      </div>
    );
  } else if (id && error) {
    content = <ErrorState message={error.message} onRetry={refetch} />;
  } else if (!ready || (id && loading)) {
    content = (
      <div aria-busy="true" aria-label="Loading meal" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <Skeleton shape="card" />
          <Skeleton shape="card" className="h-72" />
        </div>
        <Skeleton shape="card" className="h-80 lg:col-span-4" />
      </div>
    );
  } else {
    // key: a different meal (or new vs edit) starts a fresh form state.
    content = <MealEditor key={id || "new"} meal={id ? meal : null} />;
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
      <FoodLogHeader editing={Boolean(id)} />
      {content}
    </div>
  );
}
