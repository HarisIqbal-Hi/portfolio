export const profile = {
  name: "Haris Iqbal",
  initials: "HI",
  role: "Full-stack engineer",
  email: "harisiqbal44.official@gmail.com",
  github: "https://github.com/HarisIqbal-Hi",
  linkedin: "https://www.linkedin.com/in/harris-engineer/",
  location: "Berlin, Germany",
  availability: "Open to thoughtful opportunities",
  headline: "I build the systems behind products people trust.",
  summary:
    "Web engineer with nearly four years of experience building reliable fintech, healthcare, and data products across frontend systems, backend APIs, and complex user workflows.",
};

export const navItems = [
  { label: "Home", href: "#top" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const proofPoints = [
  { metric: "4 yrs", label: "shipping web products" },
  { metric: "38", label: "modules on one API layer" },
  { metric: "390+", label: "frontend test cases" },
];

export const projects = [
  {
    number: "01",
    title: "PlanSpiel",
    type: "AI architecture tool",
    description:
      "A full-stack visual modeling platform that turns natural-language prompts into editable WAM architecture diagrams, with custom graph nodes, automatic layout, persistence, and export.",
    stack: ["Next.js", "React Flow", "Gemini AI", "Express", "MongoDB"],
  },
  {
    number: "02",
    title: "DataBenken",
    type: "Geospatial data platform",
    description:
      "An interactive platform for exploring location datasets, backed by PostGIS spatial queries and a Node.js ingestion pipeline that cleans and transforms real-world GeoJSON data.",
    stack: ["Next.js", "PostGIS", "Node.js", "GeoJSON", "JWT"],
  },
];

export const skillGroups = [
  {
    label: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "TanStack Query",
      "Material UI",
      "Tailwind CSS",
      "Vue.js (basic)",
      "Accessibility",
      "Performance",
    ],
  },
  {
    label: "Backend & APIs",
    items: ["Node.js", "Express", "FastAPI", "Prisma ORM", "REST APIs", "OpenAPI"],
  },
  {
    label: "Data & Cloud",
    items: [
      "PostgreSQL",
      "PostGIS",
      "MongoDB",
      "GeoJSON",
      "AWS Amplify",
      "AWS S3",
      "Vercel",
    ],
  },
  {
    label: "Testing & Delivery",
    items: [
      "Jest",
      "Unit Testing",
      "Integration Testing",
      "Docker",
      "GitHub Actions",
      "Git",
      "Postman",
    ],
  },
  {
    label: "Architecture",
    items: [
      "Microservices",
      "Vertical Slice",
      "Clean Architecture",
      "Modular Design",
      "OOP",
      "Data Modeling",
    ],
  },
];

export const capabilities = [
  {
    icon: "</>",
    title: "What I build",
    description: "Practical software shaped around real product and business needs.",
    items: ["Responsive web applications", "Fintech and healthcare flows", "Dashboards and data products", "API integrations"],
  },
  {
    icon: "◆",
    title: "Tools I use",
    description: "A modern TypeScript stack from interface to infrastructure.",
    items: ["React, Next.js, TypeScript", "Node.js, Express, FastAPI", "PostgreSQL, PostGIS, MongoDB", "Docker, AWS, GitHub Actions"],
  },
  {
    icon: "◎",
    title: "How I work",
    description: "Clear systems, careful details, and quality that survives release day.",
    items: ["Accessible, responsive UI", "Clean and modular architecture", "Automated tests and CI/CD", "Performance and reliability"],
  },
];

export const experience = [
  {
    period: "2025 - now",
    company: "Smart Energy Pay",
    role: "Software Engineer",
    location: "Remote · Germany",
    summary:
      "Building the foundation of a neo-banking product: shared API infrastructure, KYC and KYB onboarding, session security, wallets, transactions, exports, and release-quality tooling.",
    bullets: [
      "Built a shared TypeScript API layer that centralizes token refresh, retries, file uploads, i18n requests, and joint-account scoping across 38 modules.",
      "Developed KYC, KYB, Junior KYC, and US KYC onboarding with Redux Toolkit, dynamic FormData, file uploads, and saved progress for 50+ field forms.",
      "Expanded frontend testing across authentication, API contracts, UI flows, inactivity handling, and SSR-safe utilities to roughly 390 test cases.",
    ],
    highlight: "38 modules unified · 50+ field flows · ~390 tests",
  },
  {
    period: "2022 - 2024",
    company: "Behavidence",
    role: "Software Engineer",
    location: "Remote · United States",
    summary:
      "Built privacy-minded healthcare dashboards, custom analytics, local persistence, subscription flows, and a maintainable vertical-slice frontend architecture.",
    bullets: [
      "Structured a TypeScript and React healthcare frontend with vertical-slice clean architecture, keeping feature UI, hooks, state, APIs, and types maintainable.",
      "Built custom Recharts analytics that turned patient activity and mental-health trends into clearer provider-facing dashboards.",
      "Used React Query caching to reduce repeated API calls by roughly 30%, while deployment automation cut releases from about 20 minutes to 5.",
    ],
    highlight: "30% fewer repeated API calls · releases cut from 20 to 5 min",
  },
];
