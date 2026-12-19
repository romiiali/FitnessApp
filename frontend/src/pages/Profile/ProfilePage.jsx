import { useCallback, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import useFetch from "../../hooks/useFetch";
import { createBodyMetric, listBodyMetrics } from "../../services/bodyService";
import { listWorkoutLogs } from "../../services/workoutLogService";
import PageContainer from "../../components/layout/PageContainer";
import SegmentedControl from "../../components/ui/SegmentedControl";
import StatCard from "../../components/data-display/StatCard";
import ChartCard from "../../components/charts/ChartCard";
import WeightTrendLine from "../../components/charts/WeightTrendLine";
import Skeleton from "../../components/ui/Skeleton";
import ErrorState from "../../components/ui/ErrorState";
import EmptyState from "../../components/ui/EmptyState";
import Button from "../../components/ui/Button";
import ProfileIdentityCard from "./ProfileIdentityCard";
import PRList from "./PRList";
import MeasurementGrid from "./MeasurementGrid";
import ConsistencySummary from "./ConsistencySummary";
import EditProfileModal from "./EditProfileModal";
import LogWeightModal from "./LogWeightModal";
import { biometrics as staticBiometrics } from "../../data/user";
import {
  consistencySummary,
  filterByDays,
  formatShortDate,
  goalProgress,
  personalRecords,
  streakDays,
} from "../../utils/profileStats";

const ranges = ["30 Days", "90 Days", "Yearly"];
const rangeDays = { "30 Days": 30, "90 Days": 90, Yearly: 365 };

// "-1.1 kg" from two scans, or "First scan" when there is nothing to compare with.
function change(latest, previous, key, unit) {
  if (!previous || previous[key] == null || latest[key] == null) return "First scan";
  const diff = Math.round((latest[key] - previous[key]) * 10) / 10;
  return `${diff > 0 ? "+" : ""}${diff} ${unit}`;
}

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const { showToast } = useToast();
  const [range, setRange] = useState("30 Days");
  const [editOpen, setEditOpen] = useState(false);
  const [weightOpen, setWeightOpen] = useState(false);

  // Stable handlers: Modal re-focuses its first field whenever onClose changes.
  const closeEdit = useCallback(() => setEditOpen(false), []);
  const closeWeight = useCallback(() => setWeightOpen(false), []);

  const metrics = useFetch((signal) => listBodyMetrics(user.id, { signal }), [user.id]);
  const logs = useFetch((signal) => listWorkoutLogs(user.id, { signal }), [user.id]);

  const saveProfile = async (changes) => {
    await updateUser(changes);
    showToast("Profile updated", "success");
  };

  const saveWeight = async (entry) => {
    await createBodyMetric({ userId: user.id, ...entry });
    showToast("Weight logged", "success");
    metrics.refetch();
  };

  if (metrics.loading && !metrics.data) {
    return (
      <PageContainer className="space-y-4">
        <Skeleton shape="title" />
        <Skeleton shape="card" />
        <Skeleton shape="card" />
      </PageContainer>
    );
  }

  if (metrics.error) {
    return (
      <PageContainer>
        <ErrorState message={metrics.error.message} onRetry={metrics.refetch} />
      </PageContainer>
    );
  }

  const all = metrics.data || [];
  const latest = all[all.length - 1];
  const previous = all[all.length - 2];
  const target = user.targets?.weightKg ?? 78;

  const inRange = filterByDays(all, rangeDays[range]);
  const chartData = inRange.map((m) => ({ label: formatShortDate(m.date), weight: m.weight, bodyFat: m.bodyFat }));

  const logList = logs.data || [];
  const records = personalRecords(logList);
  const consistency = consistencySummary(logList);
  const streak = streakDays(logList);

  const heightCard = staticBiometrics.find((b) => b.key === "height");

  return (
    <PageContainer className="space-y-6">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <div className="mb-1.5 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:border-sky-800 dark:bg-sky-900/40 dark:text-sky-200">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-500 motion-reduce:animate-none" />
              Glacier Telemetry
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Live Synced</span>
          </div>
          <h1 className="font-headline text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Athlete Profile &amp; Body Metrics
          </h1>
          <p className="mt-1 max-w-2xl text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            Track body composition, personal records, and training consistency from your own scans and workouts.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center md:w-auto">
          <Button icon="monitor_weight" onClick={() => setWeightOpen(true)} className="min-h-[44px]">
            Log weight
          </Button>
          <div className="w-full sm:w-72">
            <SegmentedControl options={ranges} value={range} onChange={setRange} label="Time range" />
          </div>
        </div>
      </div>

      <ProfileIdentityCard user={user} streak={streak} lastScan={latest?.date} onEdit={() => setEditOpen(true)} />

      {!latest ? (
        <EmptyState
          icon="monitor_weight"
          message="No body measurements yet."
          actionLabel="Log your first weight"
          onAction={() => setWeightOpen(true)}
        />
      ) : (
        <>
          <section>
            <div className="mb-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="material-symbols-outlined text-[22px] text-sky-700 dark:text-ice">speed</span>
                <h2 className="font-headline text-lg font-bold text-slate-900 dark:text-white">Core Biometrics</h2>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                label="Weight"
                value={latest.weight}
                unit="kg"
                badge={change(latest, previous, "weight", "kg")}
                badgeTone="emerald"
                note={`Goal: ${target.toFixed(1)} kg (${Math.abs(latest.weight - target).toFixed(1)} kg to goal)`}
                progress={goalProgress(all[0].weight, latest.weight, target)}
              />
              {heightCard && (
                <StatCard
                  label="Height"
                  value={heightCard.value}
                  unit={heightCard.unit}
                  badge={heightCard.badge}
                  badgeTone={heightCard.badgeTone}
                  note={heightCard.note}
                  progress={heightCard.progress}
                />
              )}
              <StatCard
                label="Body Fat"
                value={latest.bodyFat}
                unit="%"
                badge={change(latest, previous, "bodyFat", "%")}
                badgeTone="emerald"
                note="From your latest scan"
                progress={Math.max(0, Math.min(100, Math.round(100 - latest.bodyFat * 2)))}
                highlight
              />
              <StatCard
                label="Skeletal Muscle Mass"
                value={latest.muscleMass ?? "—"}
                unit={latest.muscleMass != null ? "kg" : undefined}
                badge={change(latest, previous, "muscleMass", "kg")}
                badgeTone="sky"
                note="From your latest scan"
                progress={latest.muscleMass != null ? Math.min(100, Math.round(latest.muscleMass * 2)) : undefined}
                highlight
              />
            </div>
          </section>

          <ChartCard
            title="Body Telemetry · Historical Composition"
            subtitle={`Weight trend vs target ${target.toFixed(1)} kg · Latest scan ${latest.date}`}
            legend={[
              { label: "Weight (kg)", color: "#0284c7" },
              { label: "Body Fat %", color: "#38bdf8" },
            ]}
          >
            {chartData.length === 0 ? (
              <EmptyState icon="monitor_weight" message={`No weight entries in the last ${rangeDays[range]} days.`} />
            ) : (
              <WeightTrendLine data={chartData} target={target} />
            )}
          </ChartCard>
        </>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {logs.error ? (
          <ErrorState message={logs.error.message} onRetry={logs.refetch} />
        ) : logs.loading && !logs.data ? (
          <Skeleton shape="card" />
        ) : (
          <PRList records={records} />
        )}
        <MeasurementGrid />
      </div>

      {!logs.error && logs.data && <ConsistencySummary items={consistency} />}

      {editOpen && <EditProfileModal user={user} onClose={closeEdit} onSave={saveProfile} />}
      {weightOpen && <LogWeightModal onClose={closeWeight} onSave={saveWeight} />}
    </PageContainer>
  );
}