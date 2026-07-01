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
    "I build frontend and full-stack web products with React, TypeScript, backend APIs, and reliable user workflows.",
};

export const navItems = [
  { label: "Home", href: "#top" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const proofPoints = [
  { metric: "4 yrs", label: "shipping web products" },
  { metric: "Optimization", label: "faster, smoother user flows" },
  { metric: "Architecture", label: "systems that scale clearly" },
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
    label: "Frontend Systems",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "TanStack Query",
      "Redux Toolkit",
      "Tailwind CSS",
    ],
  },
  {
    label: "API-Driven Products",
    items: ["Node.js", "Express.js", "REST APIs", "OpenAPI", "Prisma", "PostgreSQL", "MongoDB"],
  },
  {
    label: "Quality & Delivery",
    items: ["Jest", "Integration Testing", "Postman", "Docker", "GitHub Actions"],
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
    items: ["React, Next.js, TypeScript, JavaScript", "Node.js, Express, FastAPI", "PostgreSQL, MongoDB", "Docker, AWS, GitHub Actions"],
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
    company: "Smart Energy Pay",
    meta: "Software Engineer · Remote · Germany · 2025 – now",
    productArea: "Neo-banking product foundation",
    story:
      "I work on the product layer behind onboarding, account access, wallets, transactions, exports, and session security. The work sits between backend APIs and user-facing workflows, where small mistakes can break trust: token refresh, retries, file uploads, saved progress, localization, and different KYC/KYB paths all need to behave clearly.",
    chips: ["React", "TypeScript", "API Layer", "KYC/KYB", "Testing", "Fintech"],
  },
  {
    company: "Behavidence",
    meta: "Software Engineer · Remote · United States · 2022 – 2024",
    productArea: "Healthcare dashboards and product workflows",
    story:
      "I worked on privacy-minded healthcare web products where providers needed clear dashboards, patient activity insights, subscription flows, and reliable app configuration. My focus was turning API data, local state, charts, and user permissions into screens that stayed understandable and maintainable as the product grew.",
    chips: ["React", "Next.js", "TypeScript", "Dashboards", "Analytics", "Healthcare SaaS"],
  },
];
