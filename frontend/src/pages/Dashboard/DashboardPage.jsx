import StatCard from "../../components/data-display/StatCard";
import PageContainer from "../../components/layout/PageContainer";
import { summaryCards } from "../../data/weeklyStats";
import usePageTitle from "../../hooks/usePageTitle";
import ActiveRoutineCard from "./ActiveRoutineCard";
import AthleteHeader from "./AthleteHeader";
import InbodyCard from "./InbodyCard";
import MusclePieChart from "./MusclePieChart";
import WeeklyActivity from "./WeeklyActivity";

export default function DashboardPage() {
  usePageTitle("Dashboard");

  return (
    <PageContainer className="space-y-8">
      <AthleteHeader />

      <section aria-label="Summary" className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <StatCard
            key={card.key}
            label={card.label}
            value={card.max ? `${card.value}/${card.max}` : card.value.toLocaleString()}
            unit={card.unit}
            note={`${card.caption} · ${card.trendText}`}
            progress={card.ring}
          />
        ))}
      </section>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <ActiveRoutineCard />
          <WeeklyActivity />
        </div>
        <div className="space-y-8 lg:col-span-4">
          <MusclePieChart />
          <InbodyCard />
        </div>
      </div>
    </PageContainer>
  );
}
