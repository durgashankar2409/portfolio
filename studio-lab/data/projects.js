// Four shipped products, in the shape the lab's work designs expect.
// Source: src/data/projects.js (the live site's data).
export const projects = [
  {
    no: "01",
    tag: "REACT NATIVE · WHITE-LABEL",
    title: "ONE CODEBASE, MANY BRANDED EVENT APPS",
    oneLiner: "Tickets99, EventTitans, Poultry India and more — one React Native codebase, each on both stores.",
    problem:
      "Several distinctly branded, store-ready event apps were needed without maintaining separate codebases — with hardware-heavy on-site workflows and secure payments on both platforms.",
    build: [
      "Flavor-driven React Native + Expo architecture — branding, theming and feature flags are configuration",
      "Razorpay / Stripe payments, NFC, QR check-in and Face ID / Fingerprint auth",
      "Multi-printer Bluetooth module (Zebra, TVS, SUNMI, Brother, DCode) over ESC/POS and ZPL",
      "Each flavor shipped through EAS Build to Google Play and the App Store",
    ],
    outcomes: [
      { num: "5", label: "PRINTER BRANDS SUPPORTED" },
      { num: "2", label: "PAYMENT GATEWAYS — RAZORPAY + STRIPE" },
      { num: "2", label: "STORES — PLAY + APP STORE" },
    ],
    stack: "REACT NATIVE · EXPO · TYPESCRIPT · EAS BUILD",
    link: null,
  },
  {
    no: "02",
    tag: "REACT NATIVE · MULTI-ROLE",
    title: "QUICKSTAFF — FOUR ROLES, ONE STAFFING PLATFORM",
    oneLiner: "Workers, agencies, organizers and managers in one app — facial verification, wallet and realtime attendance.",
    problem:
      "Four very different user roles had to live in one app, with identity verification, real-time attendance and secure payouts at scale.",
    build: [
      "Role-based dashboards for workers, agencies, organizers and managers",
      "Facial verification and an in-app wallet for payouts",
      "Real-time attendance tracking and push notifications",
      "Node.js and FastAPI services on AWS with a PostgreSQL data layer",
    ],
    outcomes: [
      { num: "4", label: "USER ROLES, ONE PLATFORM" },
      { num: "2", label: "BACKEND SERVICES — NODE.JS + FASTAPI" },
      { num: "1", label: "APP FOR EVERY ROLE" },
    ],
    stack: "REACT NATIVE · NODE.JS · FASTAPI · POSTGRESQL · AWS",
    link: null,
  },
  {
    no: "03",
    tag: "WEB · FULL STACK",
    title: "SETHU — A STORY-DRIVEN SITE THAT STAYS FAST",
    oneLiner: "Public site for the SETHU initiative: storytelling-driven UX that stays fast under traffic.",
    problem:
      "The SETHU initiative needed a public site that communicates its mission clearly while staying fast for 5k+ monthly users.",
    build: [
      "React and Node.js interface with Firebase integration and realtime sync",
      "Code splitting and lazy loading for fast first paint",
      "Optimised state management for smooth performance under traffic",
      "Responsive, storytelling-driven layout",
    ],
    outcomes: [
      { num: "5K+", label: "MONTHLY USERS" },
      { num: "40%", label: "ENGAGEMENT GAIN" },
      { num: "60%", label: "FASTER LOADING" },
    ],
    stack: "REACT · NODE.JS · FIREBASE",
    link: "https://github.com/shankar379/SETHU-public",
  },
  {
    no: "04",
    tag: "PYTHON · AUTOMATION",
    title: "TIMETABLES IN THREE HOURS, NOT THREE WEEKS",
    oneLiner: "A constraint-driven scheduling engine for academic departments.",
    problem:
      "Timetables were built by hand over three weeks — error-prone, full of clashes, and hard to balance across departments.",
    build: [
      "Python and Django scheduling engine that resolves conflicts automatically",
      "Respects faculty availability, room capacity and curriculum priorities",
      "Cross-department resource sharing with collision detection",
      "Modular design, ready for API and campus-wide integration",
    ],
    outcomes: [
      { num: "200+", label: "ADMIN HOURS SAVED A YEAR" },
      { num: "500+", label: "WEEKLY SCHEDULES" },
      { num: "98%", label: "ACCURACY" },
    ],
    stack: "PYTHON · DJANGO · SQLITE",
    link: "https://github.com/shankar379/TG_NEW",
  },
];
