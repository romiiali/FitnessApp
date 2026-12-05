import ChartCard from "../../components/charts/ChartCard";
import MuscleDistributionPie from "../../components/charts/MuscleDistributionPie";
import { muscleDistribution } from "../../data/weeklyStats";

export default function MusclePieChart() {
  return (
    <ChartCard title="Muscle Distribution" subtitle="Share of sets this month">
      <MuscleDistributionPie data={muscleDistribution} />
    </ChartCard>
  );
}
