// Content for the Home (landing) page sections.
export const hero = {
  badge: "Next-Gen Athletic Intelligence",
  badgeNote: "Glacier Engine v4.2 Live",
  titleTop: "Train Harder.",
  titleHighlight: "Track Smarter.",
  text: "Precision biomechanical workouts, live crowd capacity monitoring, and metabolic nutrition coaching engineered for athletes across all Cairo performance sanctuaries.",
  primaryCta: { label: "Launch Athlete Dashboard", to: "/dashboard", icon: "arrow_forward" },
  secondaryCta: { label: "Cairo Gate NFC Entry", to: "/login", icon: "contactless" },
};

export const telemetry = {
  biometrics: { label: "Neural Biometrics", sync: "99.8% SYNC", title: "Hypertrophy Index",
    text: "Adaptive volume calibrated for Chest & Ant. Deltoids", bars: [5, 7, 10, 8, 12, 9, 6] },
  loadZone: { label: "Real-time Load Zone", value: 4.2, max: 5.0, icon: "vital_signs",
    burnLabel: "Glycogen Burn Rate", burnValue: "142 g/hr", burnPercent: 78,
    stats: [{ label: "RPE", value: "8.5" }, { label: "VO2 Max", value: "56.4" }, { label: "Rest", value: "72s" }] },
  turnstile: { label: "NFC Turnstile", status: "Active", branch: "Zamalek Branch • Main Bay",
    gate: "Turnstile #04", flow: "Open Flow" },
};

export const stats = [
  { value: "99k", suffix: "+", label: "Active Athletes", note: "Cairo & Giza Hubs" },
  { value: "428", suffix: "+", label: "Scientific Routines", note: "Biomechanic Certified" },
  { value: "98", suffix: "%", label: "Goal Achievement", note: "Quarterly Cohorts" },
  { value: "34%", label: "Live Club Flow", note: "Optimal Lifting Window", live: true },
];

export const features = [
  { icon: "neurology", tone: "sky", title: "Custom AI Workouts", linkText: "Explore Library", to: "/exercises",
    text: "Dynamic volume scaling responds to central nervous system recovery, prior load, and velocity feedback on barbell lifts." },
  { icon: "restaurant", tone: "cyan", title: "Precision Macro Guidance", linkText: "View Nutrition Plan", to: "/nutrition",
    text: "Micro-timed glycogen re-synthesis and branch-chained amino allocation timed specifically to your active gym checkout time." },
  { icon: "contactless", tone: "sky", title: "Smart Turnstile NFC", linkText: "NFC Cairo Gate", to: "/login",
    text: "Instant zero-latency frictionless access across all branches. Automatically reserves your locker and primes recovery shake kiosks." },
];

// Locations come from src/data/club.js (branches) so they stay in sync with Login/Register.

export const plans = [
  { tier: "Tier 01", tag: "Single Hub", name: "Standard Club", price: 29,
    text: "Essential gym access with contactless entry.", cta: "Get Standard", to: "/register",
    features: [
      { text: "Full access to chosen home branch", included: true },
      { text: "NFC smart turnstile instant entry", included: true },
      { text: "Standard workout log tracking", included: true },
      { text: "Multi-branch roaming", included: false },
      { text: "Dynamic AI Macro Coach", included: false },
    ] },
  { tier: "Tier 02", tag: "All Branches", name: "All-Access Pro", price: 39, popular: true,
    text: "Complete ecosystem access with predictive intelligence.", cta: "Join All-Access Pro", to: "/register",
    features: [
      { text: "Access all Cairo locations 24/7", included: true },
      { text: "Dynamic AI Volume & Macro Engine", included: true },
      { text: "Live turnstile & floor crowd heatmaps", included: true },
      { text: "Sauna & Cryotherapy recovery suites", included: true },
      { text: "Priority locker digital reservation", included: true },
    ] },
  { tier: "Tier 03", tag: "VIP Coach", name: "Elite PT Hybrid", price: 79, accent: "violet",
    text: "Human master coach combined with AI analytics.", cta: "Explore Elite PT", to: "/register",
    features: [
      { text: "Everything in All-Access Pro", included: true },
      { text: "4 Monthly 1-on-1 PT Bio-mechanic reviews", included: true },
      { text: "Direct WhatsApp sync with elite coach", included: true },
      { text: "Monthly InBody 770 Body Composition scan", included: true },
      { text: "Complimentary monthly shake allocation", included: true },
    ] },
];
