import { branches } from "../../data/club";
import usePageTitle from "../../hooks/usePageTitle";
import FeatureCard from "./FeatureCard";
import HeroSection from "./HeroSection";
import LocationCard from "./LocationCard";
import PricingCard from "./PricingCard";
import SectionIntro from "./SectionIntro";
import StatsStrip from "./StatsStrip";
import { features, hero, plans, stats, telemetry } from "./homeData";

export default function HomePage() {
  usePageTitle("Train Harder. Track Smarter.");

  return (
    <>
      <HeroSection hero={hero} telemetry={telemetry} />
      <StatsStrip stats={stats} />

      <section aria-labelledby="pillars-title" className="w-full px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionIntro id="pillars-title" eyebrow="Core Architectural Pillars" title="Integrated Conditioning Engine" />
            <p className="max-w-md text-sm text-slate-600 dark:text-slate-300">
              Biometrics, sensor-suite, and dietary algorithms connected into a single frosted dashboard.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section id="locations" aria-labelledby="locations-title" className="w-full px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          <SectionIntro id="locations-title" eyebrow="Cairo Sanctuaries" title="Engineered Gym Hubs" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {branches.map((branch) => (
              <LocationCard key={branch.id} branch={branch} />
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" aria-labelledby="pricing-title" className="w-full px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionIntro id="pricing-title" eyebrow="Transparent Investment" title="Calibrated for Every Athlete" align="center">
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              Zero sign-up surcharges. Cancel or freeze anytime through the Fit 99 companion app.
            </p>
          </SectionIntro>
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 lg:gap-8">
            {plans.map((plan) => (
              <PricingCard key={plan.name} plan={plan} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
