import { useState } from "react";
import PageContainer from "../../components/layout/PageContainer";
import SegmentedControl from "../../components/ui/SegmentedControl";
import StatCard from "../../components/data-display/StatCard";
import ProfileIdentityCard from "./ProfileIdentityCard";
import PRList from "./PRList";
import MeasurementGrid from "./MeasurementGrid";
import ConsistencySummary from "./ConsistencySummary";
import { biometrics, inbodyScan } from "../../data/user";

const ranges = ["30 Days", "90 Days", "Yearly"];

export default function ProfilePage() {
  const [range, setRange] = useState("30 Days");

  return (
    <PageContainer className="space-y-6">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <div className="mb-1.5 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-sky-700">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-500" />
              Glacier Telemetry
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Live Synced</span>
          </div>
          <h1 className="font-headline text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Athlete Profile &amp; Body Metrics
          </h1>
          <p className="mt-1 max-w-2xl text-xs text-slate-500 sm:text-sm">
            Track body composition, personal records, and training consistency with InBody 770 bioelectrical impedance biometrics.
          </p>
        </div>
        <div className="w-full md:w-72">
          <SegmentedControl options={ranges} value={range} onChange={setRange} label="Time range" />
        </div>
      </div>

      <ProfileIdentityCard />

      <section>
        <div className="mb-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="material-symbols-outlined text-[22px] text-sky-700">speed</span>
            <h2 className="font-headline text-lg font-bold text-slate-900">Core Biometrics</h2>
          </div>
          <span className="flex items-center gap-1 rounded-full border border-sky-200 bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-sky-700">
            <span aria-hidden="true" className="material-symbols-outlined text-[13px]">sync</span>
            InBody 770 Calibrated
          </span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {biometrics.map((b, i) => (
            <StatCard
              key={b.key}
              label={b.label}
              value={b.value}
              unit={b.unit}
              badge={b.badge}
              badgeTone={b.badgeTone}
              note={b.note}
              progress={b.progress}
              highlight={i >= 2}
            />
          ))}
        </div>
      </section>

      {/* Weight trend chart goes here (WeightTrendLine) */}
      <section className="rounded-2xl border border-sky-200/70 bg-white/85 p-6 shadow-sm backdrop-blur-xl lg:p-7">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-sky-700">insights</span>
          <h2 className="font-headline text-lg font-bold text-slate-900">
            InBody 770 Telemetry · Historical Composition
          </h2>
        </div>
        <p className="mt-0.5 text-xs text-slate-500">
          Chart coming next. Latest scan: {inbodyScan.date} · BMI {inbodyScan.bmi} {inbodyScan.bmiLabel}
        </p>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PRList />
        <MeasurementGrid />
      </div>

      <ConsistencySummary />
    </PageContainer>
  );
}