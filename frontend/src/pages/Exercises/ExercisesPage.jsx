import { useEffect, useMemo, useState } from "react";
import PageContainer from "../../components/layout/PageContainer";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import ErrorState from "../../components/ui/ErrorState";
import FilterChips from "../../components/ui/FilterChips";
import Skeleton from "../../components/ui/Skeleton";
import { useAuth } from "../../context/AuthContext";
import { difficulties } from "../../data/exercises";
import { programCategories } from "../../data/programs";
import useDebounce from "../../hooks/useDebounce";
import useFetch from "../../hooks/useFetch";
import usePageTitle from "../../hooks/usePageTitle";
import { isOwnExercise, listExercises } from "../../services/exerciseService";
import { listPrograms } from "../../services/programService";
import AddToRoutineModal from "../ExerciseDetail/AddToRoutineModal";
import ExerciseFilters from "./ExerciseFilters";
import ExerciseGrid, { ExerciseGridSkeleton } from "./ExerciseGrid";
import Pagination from "./Pagination";
import ProgramCard from "./ProgramCard";
import SearchBar from "./SearchBar";

const PAGE_SIZE = 6;

const sorters = {
  name: (a, b) => a.name.localeCompare(b.name),
  difficulty: (a, b) =>
    difficulties.indexOf(a.difficulty) - difficulties.indexOf(b.difficulty) || a.name.localeCompare(b.name),
};

export default function ExercisesPage() {
  usePageTitle("Workouts");
  const { user } = useAuth();
  const [category, setCategory] = useState("All Programs");
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ muscleGroup: "", equipment: "", difficulty: "" });
  const [sort, setSort] = useState("name");
  const [page, setPage] = useState(1);
  const [quickAdd, setQuickAdd] = useState(null);
  const debouncedSearch = useDebounce(search, 300);

  const exercisesRequest = useFetch((signal) => listExercises({ signal }), []);
  const programsRequest = useFetch((signal) => listPrograms({ signal }), []);
  const exercises = exercisesRequest.data;
  const programs = programsRequest.data;

  const visiblePrograms = (programs || []).filter(
    (p) => category === "All Programs" || p.category === category || p.tags?.includes(category)
  );

  const results = useMemo(() => {
    if (!exercises) return [];
    const q = debouncedSearch.trim().toLowerCase();
    return exercises
      .filter(
        (ex) =>
          (!q || ex.name.toLowerCase().includes(q) || (ex.target || "").toLowerCase().includes(q)) &&
          (!filters.muscleGroup || ex.muscleGroup === filters.muscleGroup) &&
          (!filters.equipment || ex.equipment === filters.equipment) &&
          (!filters.difficulty || ex.difficulty === filters.difficulty)
      )
      .sort(sorters[sort]);
  }, [exercises, debouncedSearch, filters, sort]);

  // go back to page 1 when the search, filters or sort change
  useEffect(() => setPage(1), [debouncedSearch, filters, sort]);

  const totalPages = Math.ceil(results.length / PAGE_SIZE);
  const pageItems = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const isOwn = (exercise) => isOwnExercise(exercise, user);

  return (
    <PageContainer className="space-y-8">
      <PageHeader
        eyebrow="Catalog Directory"
        icon="fitness_center"
        title="Workouts & Performance Library"
        subtitle="Browse curated programs and search the full exercise bank."
        actions={
          <>
            <Button variant="secondary" icon="add" to="/exercises/new">Add Exercise</Button>
            <Button icon="add_circle" to="/routine-builder">Build Workout</Button>
          </>
        }
      >
        <FilterChips label="Program category" options={programCategories} value={category} onChange={setCategory} />
      </PageHeader>

      <section aria-labelledby="programs-title" aria-busy={programsRequest.loading} className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 id="programs-title" className="font-headline text-xl font-bold text-slate-900 dark:text-white">Curated Training Programs</h2>
          {programs && <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{visiblePrograms.length} programs</span>}
        </div>
        {programsRequest.error ? (
          <ErrorState message={programsRequest.error.message} onRetry={programsRequest.refetch} />
        ) : programsRequest.loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2].map((i) => <Skeleton key={i} shape="card" className="h-96" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visiblePrograms.map((p) => (
              <ProgramCard key={p.id} program={p} />
            ))}
          </div>
        )}
      </section>

      <Card as="section" padding="lg" aria-labelledby="bank-title" aria-busy={exercisesRequest.loading} className="space-y-6">
        <div>
          <h2 id="bank-title" className="font-headline text-xl font-bold text-slate-900 dark:text-white">Exercise Bank</h2>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">Search by name or target muscle, then narrow it down with the filters.</p>
        </div>
        <SearchBar value={search} onChange={setSearch} />
        <ExerciseFilters filters={filters} onChange={setFilters} sort={sort} onSortChange={setSort} />

        {exercisesRequest.error ? (
          <ErrorState message={exercisesRequest.error.message} onRetry={exercisesRequest.refetch} />
        ) : exercisesRequest.loading ? (
          <ExerciseGridSkeleton />
        ) : (
          <>
            <p role="status" className="text-xs text-slate-600 dark:text-slate-300">{results.length} exercises found</p>
            <ExerciseGrid exercises={pageItems} isOwn={isOwn} onQuickAdd={setQuickAdd} />
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </>
        )}
      </Card>

      {quickAdd && (
        <AddToRoutineModal key={quickAdd.id} open onClose={() => setQuickAdd(null)} exercise={quickAdd} />
      )}
    </PageContainer>
  );
}
