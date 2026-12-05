import { useEffect, useMemo, useState } from "react";
import PageContainer from "../../components/layout/PageContainer";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import FilterChips from "../../components/ui/FilterChips";
import { exercises } from "../../data/exercises";
import { programCategories, programs } from "../../data/programs";
import useDebounce from "../../hooks/useDebounce";
import usePageTitle from "../../hooks/usePageTitle";
import ExerciseFilters from "./ExerciseFilters";
import ExerciseGrid from "./ExerciseGrid";
import Pagination from "./Pagination";
import ProgramCard from "./ProgramCard";
import SearchBar from "./SearchBar";

const PAGE_SIZE = 6;

export default function ExercisesPage() {
  usePageTitle("Workouts");
  const [category, setCategory] = useState("All Programs");
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ muscleGroup: "", equipment: "", difficulty: "" });
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search, 300);

  const visiblePrograms = programs.filter(
    (p) => category === "All Programs" || p.category === category || p.tags?.includes(category)
  );

  const results = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    return exercises.filter(
      (ex) =>
        (!q || ex.name.toLowerCase().includes(q) || ex.target.toLowerCase().includes(q)) &&
        (!filters.muscleGroup || ex.muscleGroup === filters.muscleGroup) &&
        (!filters.equipment || ex.equipment === filters.equipment) &&
        (!filters.difficulty || ex.difficulty === filters.difficulty)
    );
  }, [debouncedSearch, filters]);

  // go back to page 1 when the search or filters change
  useEffect(() => setPage(1), [debouncedSearch, filters]);

  const totalPages = Math.ceil(results.length / PAGE_SIZE);
  const pageItems = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <PageContainer className="space-y-8">
      <PageHeader
        eyebrow="Catalog Directory"
        icon="fitness_center"
        title="Workouts & Performance Library"
        subtitle="Browse curated programs and search the full exercise bank."
        actions={<Button icon="add_circle" to="/routine-builder">Build Workout</Button>}
      >
        <FilterChips label="Program category" options={programCategories} value={category} onChange={setCategory} />
      </PageHeader>

      <section aria-labelledby="programs-title" className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 id="programs-title" className="font-headline text-xl font-bold text-slate-900">Curated Training Programs</h2>
          <span className="text-xs font-semibold text-slate-600">{visiblePrograms.length} programs</span>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visiblePrograms.map((p) => (
            <ProgramCard key={p.id} program={p} />
          ))}
        </div>
      </section>

      <Card as="section" padding="lg" aria-labelledby="bank-title" className="space-y-6">
        <div>
          <h2 id="bank-title" className="font-headline text-xl font-bold text-slate-900">Exercise Bank</h2>
          <p className="mt-0.5 text-xs text-slate-600">Search by name or target muscle, then narrow it down with the filters.</p>
        </div>
        <SearchBar value={search} onChange={setSearch} />
        <ExerciseFilters filters={filters} onChange={setFilters} />
        <p role="status" className="text-xs text-slate-600">{results.length} exercises found</p>
        <ExerciseGrid exercises={pageItems} />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </Card>
    </PageContainer>
  );
}
