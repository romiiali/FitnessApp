// Gym branches, coaches and form options shared by Login, Register, Builder and Home.
export const branches = [
  { id: "zamalek", name: "Zamalek Arena", turnstile: "Main Bay (Turnstile #04)",
    address: "26th of July St.", description: "Nile Front Olympic Platforms, Eleiko bars, InBody 770 suite.",
    hours: "06:00 – 00:00 Daily", isOpen: true },
  { id: "new-cairo", name: "New Cairo Performance Lab", turnstile: "Studio Gate A",
    address: "90th Street North", description: "Boutique Cycling Studio, Recovery Cryotherapy & Sauna.",
    hours: "24/7 All-Access", isOpen: true },
  { id: "sheikh-zayed", name: "Sheikh Zayed Flagship", turnstile: "Olympic Floor",
    address: "Arkan Plaza Perimeter", description: "3-Floor High Performance Functional & Powerlifting bay.",
    hours: "06:00 – 23:00 Daily", isOpen: true },
];

export const coaches = [
  { id: "karim", name: "Coach Karim Adel", initials: "KA", role: "Lead Strength" },
  { id: "elena", name: "Coach Elena Rostova", initials: "ER", role: "Biomechanics" },
  { id: "marcus", name: "Coach Marcus Vance", initials: "MV", role: "Velocity & Power" },
  { id: "nour", name: "Coach Nour", initials: "CN", role: "Spinning & Nutrition" },
  { id: "self", name: "Self-Directed Protocol", initials: "SD", role: "No coach" },
];

export const goals = ["Build muscle", "Lose fat", "Improve endurance", "General fitness"];

export const mobileNetworks = "Vodafone, Orange, Etisalat, or WE mobile network.";

// Demo accounts for the "Fast athlete login" buttons on the Login page.
export const demoAccounts = [
  { label: "Omar Hassan (Athlete)", phone: "100 482 1937", passcode: "992482" },
  { label: "Coach Karim (Staff)", phone: "101 555 0142", passcode: "123456" },
];
