import { useMemo } from "react";
import StatCard from "../../components/data-display/StatCard";
import PageContainer from "../../components/layout/PageContainer";
import Card from "../../components/ui/Card";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import Skeleton from "../../components/ui/Skeleton";
import { useAuth } from "../../context/AuthContext";
import useFetch from "../../hooks/useFetch";
import usePageTitle from "../../hooks/usePageTitle";
import { listBodyMetrics } from "../../services/bodyService";
import { listRoutines } from "../../services/routineService";
import { listWorkoutLogs } from "../../services/workoutLogService";
import { daysAgoISO } from "../../utils/date";
import { setsPerMuscleGroup, sinceDate, streakDays, totals, weeklyActivity } from "../../utils/stats";
import ActiveRoutineCard from "./ActiveRoutineCard";
import AthleteHeader from "./AthleteHeader";
import InbodyCard from "./InbodyCard";
import MusclePieChart from "./MusclePieChart";
import WeeklyActivity from "./WeeklyActivity";

const MONTHLY_TARGET = 16;

// All three lists load in parallel; one error state covers them.
function loadDashboard(userId, signal) {
  return Promise.all([
    listWorkoutLogs(userId, { signal }),
    listRoutines(userId, { signal }),
    listBodyMetrics(userId, { signal }),
  ]).then(([logs, routines, metrics]) => ({ logs, routines, metrics }));
}

export default function DashboardPage() {
  usePageTitle("Dashboard");
  const { user } = useAuth();
  const { data, loading, error, refetch } = useFetch((signal) => loadDashboard(user.id, signal), [user.id]);

  // Recalculated only when the data changes, not on every render.
  const stats = useMemo(() => {
    if (!data) return null;
    const { logs } = data;
    const all = totals(logs);
    const last30 = sinceDate(logs, daysAgoISO(29));
    return {
      all,
      month: totals(last30),
      streak: streakDays(logs),
      week: weeklyActivity(logs),
      muscles: setsPerMuscleGroup(last30),
    };
  }, [data]);

  if (loading) {
    return (
      <PageContainer className="space-y-8">
        <Skeleton shape="card" className="h-36" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((i) => <Skeleton key={i} shape="card" className="h-36" />)}
        </div>
        <Skeleton shape="card" className="h-80" />
      </PageContainer>
    );
  }

  if (error) {
    return (
      <PageContainer className="space-y-8">
        <AthleteHeader user={user} />
        <ErrorState message={error.message} onRetry={refetch} />
      </PageContainer>
    );
  }

  const { routines, metrics } = data;
  const latestMetric = metrics[metrics.length - 1];
  const hasLogs = stats.all.workouts > 0;

  const cards = [
    {
      key: "workouts",
      label: "Total Workouts",
      value: stats.all.workouts.toLocaleString(),
      note: `${stats.month.workouts} of ${MONTHLY_TARGET} in the last 30 days`,
      progress: Math.min(100, Math.round((stats.month.workouts / MONTHLY_TARGET) * 100)),
    },
    {
      key: "calories",
      label: "Calories Burned",
      value: stats.all.calories.toLocaleString(),
      unit: "kcal",
      note: `${stats.month.calories.toLocaleString()} kcal in the last 30 days`,
    },
    {
      key: "tonnage",
      label: "Volume (7 days)",
      value: (Math.round(stats.week.reduce((sum, d) => sum + d.tonnage, 0) * 10) / 10).toLocaleString(),
      unit: "t",
      note: "Reps × load over the last 7 days",
    },
    {
      key: "streak",
      label: "Streak",
      value: stats.streak,
      unit: stats.streak === 1 ? "day" : "days",
      note: hasLogs ? "Days in a row with a workout" : "Log a workout to start one",
    },
  ];

  return (
    <PageContainer className="space-y-8">
      <AthleteHeader user={user} streak={stats.streak} />

      <section aria-label="Summary" className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <StatCard key={card.key} label={card.label} value={card.value} unit={card.unit} note={card.note} progress={card.progress} />
        ))}
      </section>

      {!hasLogs && (
        <Card>
          <EmptyState
            icon="fitness_center"
            message="No workouts logged yet. Open a routine in the Builder and finish a session: your charts fill in from there."
          />
        </Card>
      )}

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <ActiveRoutineCard routine={routines[0]} logs={data.logs} />
          {hasLogs && <WeeklyActivity data={stats.week} />}
        </div>
        <div className="space-y-8 lg:col-span-4">
          {hasLogs && <MusclePieChart data={stats.muscles} />}
          <InbodyCard metric={latestMetric} previous={metrics[metrics.length - 2]} />
        </div>
      </div>
    </PageContainer>
  );
}
