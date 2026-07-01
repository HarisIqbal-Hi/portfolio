import type { ProjectRoom, StoryProgressStep, StoryScene, WorkingStyle } from "@/app/types/story";

export const initialStorySceneId = "modeSelection";
export const finalStorySceneId = "nextChapter";
export const projectRoomsSceneId = "projectRooms";

export const storyScenes: Record<string, StoryScene> = {
  // ─── Entry ─────────────────────────────────────────────────────────────────
  modeSelection: {
    id: "modeSelection",
    chapterNumber: 0,
    chapterTitle: "Choose Your Path",
    eyebrow: "Story Mode: The Builder's Path",
    title: "Before the story begins, choose your path.",
    body: [
      "Hi, I am Haris Iqbal.",
      "Full-Stack Engineer · Berlin · 4 years building fintech, healthcare, and data products.",
      "Every recruiter has two minutes. Every curious reader has five.",
      "Choose how you want to explore.",
    ],
    progressLabel: "Start",
    visualType: "intro",
    backgroundVariant: "gate",
    choices: [
      {
        label: "Show me the proof",
        description: "A fast 2-minute recruiter path through my skills, experience, and real product work.",
        nextSceneId: "recruiterPath",
        variant: "primary",
        mode: "recruiter",
      },
      {
        label: "Show me the journey",
        description: "A slower 5-minute story through the engineer behind the work.",
        nextSceneId: "curiosity",
        variant: "secondary",
        mode: "story",
      },
    ],
  },

  // ─── Recruiter Path — Step 1: Who I Am ────────────────────────────────────
  recruiterPath: {
    id: "recruiterPath",
    chapterNumber: 1,
    chapterTitle: "Recruiter Mode",
    eyebrow: "The Direct Path",
    title: "4 years. Fintech. Healthcare. Real products.",
    body: [
      "I am a Full-Stack Engineer based in Berlin with nearly 4 years of experience.",
      "TypeScript, React, Next.js, Node.js, Express — the full web stack.",
      "My work lives close to real product logic: secure flows, API contracts, user-facing complexity.",
      "I have shipped production software for a fintech startup and a US healthcare platform.",
    ],
    progressLabel: "Direct Path",
    visualType: "products",
    backgroundVariant: "products",
    choices: [
      {
        label: "Show my work experience",
        description: "Smart Energy Pay and Behavidence — what I built, shipped, and owned.",
        nextSceneId: "recruiterExperience",
        variant: "primary",
      },
      {
        label: "Show my projects",
        description: "PlanSpiel and DataBenken — full-stack builds from scratch.",
        nextSceneId: "projectRooms",
        variant: "secondary",
      },
    ],
  },

  // ─── Recruiter Path — Step 2: Work Experience ─────────────────────────────
  recruiterExperience: {
    id: "recruiterExperience",
    chapterNumber: 2,
    chapterTitle: "Recruiter Mode",
    eyebrow: "Selected Work",
    title: "Products I helped ship.",
    body: [
      "Product systems I helped shape across onboarding, dashboards, APIs, data states, testing, and release quality.",
      "Smart Energy Pay (2025 – now): Neo-banking product foundation.",
      "I work on the product layer behind onboarding, account access, wallets, transactions, exports, and session security, connecting backend APIs with user-facing workflows that need to behave clearly.",
      "Behavidence (2022 – 2024): Healthcare dashboards and product workflows.",
      "I worked on privacy-minded healthcare web products with provider dashboards, patient activity insights, subscription flows, and reliable app configuration.",
    ],
    progressLabel: "Experience",
    visualType: "products",
    backgroundVariant: "foundation",
    choices: [
      {
        label: "Show my projects",
        description: "Two personal full-stack projects built from scratch.",
        nextSceneId: "projectRooms",
        variant: "primary",
      },
      {
        label: "Show how I work",
        description: "My approach, strengths, and how I think about building.",
        nextSceneId: "workingStyle",
        variant: "secondary",
      },
    ],
  },

  // ─── Recruiter Path — Step 3: Projects (Project Rooms) ────────────────────
  // projectRooms is shared, see below

  // ─── Recruiter Path — Step 4: Working Style ───────────────────────────────
  // workingStyle is shared, see below

  // ─── Recruiter Path — Step 5: Contact ─────────────────────────────────────
  // nextChapter is shared, see below

  // ─── Story Path — Curiosity ───────────────────────────────────────────────
  curiosity: {
    id: "curiosity",
    chapterNumber: 1,
    chapterTitle: "Chapter 1 — Curiosity",
    eyebrow: "Story Mode",
    title: "Every developer has a starting point.",
    body: [
      "Mine began with curiosity, small experiments, and one simple question.",
      "Can I turn an idea into something real?",
      "At first, it was not about perfect architecture or polished interfaces.",
      "It was about understanding how software thinks — and how small decisions shape the final experience.",
    ],
    progressLabel: "Curiosity",
    visualType: "intro",
    backgroundVariant: "curiosity",
    choices: [
      {
        label: "Show me the first builds",
        description: "The early experiments that shaped the foundation.",
        nextSceneId: "firstBuilds",
        variant: "primary",
      },
      {
        label: "Take me to the professional path",
        description: "Skip ahead to real-world products and teams.",
        nextSceneId: "realProducts",
        variant: "secondary",
      },
    ],
  },

  firstBuilds: {
    id: "firstBuilds",
    chapterNumber: 2,
    chapterTitle: "Chapter 2 — First Builds",
    eyebrow: "Early lessons",
    title: "The early projects were not glamorous, but they were important.",
    body: [
      "A hospital desktop system. A backend store API. A cart application. A Chrome extension.",
      "Each project added one lesson.",
      "Structure data. Design flows. Connect logic. Handle users.",
      "Turn rough ideas into usable software.",
    ],
    progressLabel: "First Builds",
    visualType: "foundation",
    backgroundVariant: "foundation",
    choices: [
      {
        label: "Continue to real products",
        description: "Move from practice work to production systems.",
        nextSceneId: "realProducts",
        variant: "primary",
      },
      {
        label: "Show the technical foundation",
        description: "See how the full-stack base was built.",
        nextSceneId: "technicalFoundation",
        variant: "secondary",
      },
    ],
  },

  technicalFoundation: {
    id: "technicalFoundation",
    chapterNumber: 2,
    chapterTitle: "Chapter 2 — Technical Foundation",
    eyebrow: "The base layer",
    title: "Before the bigger product work, the foundation came first.",
    body: [
      "Frontend taught me how users see and feel software.",
      "Backend taught me how systems protect, store, and move data.",
      "Testing and deployment taught me that software is not finished when it runs locally.",
      "It is finished when it works reliably for real users.",
    ],
    progressLabel: "Foundation",
    visualType: "foundation",
    backgroundVariant: "foundation",
    choices: [
      {
        label: "Move to real-world experience",
        description: "See where these skills were applied in production.",
        nextSceneId: "realProducts",
        variant: "primary",
      },
      {
        label: "Jump to project rooms",
        description: "Browse the specific projects directly.",
        nextSceneId: "projectRooms",
        variant: "secondary",
      },
    ],
  },

  realProducts: {
    id: "realProducts",
    chapterNumber: 3,
    chapterTitle: "Chapter 3 — Real Products",
    eyebrow: "Where clarity matters",
    title: "Then the work moved from practice projects to real products.",
    body: [
      "Healthcare platforms. Fintech flows. Secure onboarding. Data dashboards.",
      "Systems where clarity, trust, and performance were not optional.",
      "This is where I learned that frontend work is not only about building screens.",
      "It is about helping people complete important actions without confusion.",
    ],
    progressLabel: "Real Products",
    visualType: "products",
    backgroundVariant: "products",
    choices: [
      {
        label: "Show strongest projects",
        description: "Explore the key products in detail.",
        nextSceneId: "projectRooms",
        variant: "primary",
      },
      {
        label: "Show working style",
        description: "See the patterns behind how I build.",
        nextSceneId: "workingStyle",
        variant: "secondary",
      },
    ],
  },

  // ─── Shared Scenes ─────────────────────────────────────────────────────────
  projectRooms: {
    id: "projectRooms",
    chapterNumber: 4,
    chapterTitle: "Chapter 4 — Project Rooms",
    eyebrow: "Choose a room",
    title: "Every project has a door into a different kind of problem.",
    body: [
      "A focused path through my strongest product work, technical decisions, and projects built from scratch.",
      "Open a room, scan the problem, and see how I turned ideas, APIs, and product flows into working software.",
    ],
    progressLabel: "Project Rooms",
    visualType: "projects",
    backgroundVariant: "projects",
    choices: [
      {
        label: "Continue the story",
        description: "Move on to working style and the final chapter.",
        nextSceneId: "workingStyle",
        variant: "primary",
      },
      {
        label: "Skip to contact",
        description: "Go directly to the next chapter.",
        nextSceneId: "nextChapter",
        variant: "secondary",
      },
    ],
  },

  workingStyle: {
    id: "workingStyle",
    chapterNumber: 5,
    chapterTitle: "Chapter 5 — Working Style",
    eyebrow: "How I build",
    title: "Over time, my strongest pattern became clear.",
    body: [
      "I work best where product logic is messy, user flows need structure, and the interface has real responsibility.",
      "Close to the boundary between user actions, business rules, and data contracts.",
      "My focus: turn complex product requirements into software that feels clear and reliable.",
      "The best work happens when careful engineering meets real user attention.",
    ],
    progressLabel: "Working Style",
    visualType: "working-style",
    backgroundVariant: "working-style",
    choices: [
      {
        label: "Show the final chapter",
        description: "See where the story goes next.",
        nextSceneId: "nextChapter",
        variant: "primary",
      },
      {
        label: "Go back to projects",
        description: "Revisit the project rooms.",
        nextSceneId: "projectRooms",
        variant: "secondary",
      },
    ],
  },

  nextChapter: {
    id: "nextChapter",
    chapterNumber: 6,
    chapterTitle: "Chapter 6 — The Next Chapter",
    eyebrow: "Contact",
    title: "The story is still being written.",
    body: [
      "Right now, I am looking for the next product, team, and problem to solve.",
      "Where I can bring careful engineering, strong ownership, and a product-minded approach.",
      "Maybe the next chapter starts with a conversation.",
    ],
    progressLabel: "Next Chapter",
    visualType: "contact",
    backgroundVariant: "contact",
    choices: [],
  },
};

// ─── Project Rooms — real CV content ─────────────────────────────────────────
export const projectRooms: ProjectRoom[] = [
  {
    id: "sep-fintech",
    title: "Smart Energy Pay",
    subtitle: "Neo-banking platform · Fintech · Berlin (Remote, 2025 – Present)",
    body: [
      "A neo-banking platform where onboarding, wallets, and transaction flows had to work reliably across 38 frontend modules.",
      "My responsibility: centralize the API layer, ship the KYC/KYB flows, and make sure releases were safe.",
    ],
    problem:
      "38 disconnected frontend modules each handling auth, retries, and file uploads differently — creating inconsistency and fragility.",
    action:
      "Built a shared TypeScript request layer with token refresh, retries, i18n, file uploads, and joint-account scoping used across the entire platform.",
    result:
      "Consistent API behavior platform-wide. KYC/KYB onboarding delivered across 50+ fields. 390 tests across 50 files. Automated CI/CD with GitHub Actions.",
    tags: ["TypeScript", "React", "Next.js", "Node.js", "KYC/KYB", "GitHub Actions", "Jest"],
  },
  {
    id: "behavidence-healthcare",
    title: "Behavidence",
    subtitle: "Healthcare SaaS · Mental health platform · United States (Remote, 2022 – 2024)",
    body: [
      "A healthcare SaaS platform where provider-facing dashboards needed to be clear, fast, and trustworthy.",
      "I structured the frontend architecture and built the analytics views used by care teams.",
    ],
    problem:
      "Dashboard data was slow to load, the frontend had no consistent structure, and releases required 20 minutes of manual work.",
    action:
      "Applied vertical-slice clean architecture. Built Recharts analytics dashboards. Added React Query caching. Moved deployments to AWS Amplify + GitHub Actions.",
    result:
      "30% reduction in API calls. Release time cut from 20 to 5 minutes. A maintainable feature-sliced codebase used across the full product.",
    tags: ["TypeScript", "React", "Next.js", "Recharts", "React Query", "AWS Amplify", "Material UI"],
  },
  {
    id: "planspiel-diagram-editor",
    title: "PlanSpiel — WAM Diagram Editor",
    subtitle: "Personal project · Full-stack · Nov 2025 – Mar 2026",
    body: [
      "A full-stack architecture modeling platform where users visually design WebComposition Architecture Model diagrams.",
      "The core challenge was making AI-generated output editable — turning Gemini responses into structured diagram data.",
    ],
    problem:
      "Architecture diagrams are usually static images or complex tools. Users needed a conversational way to generate and edit system diagrams.",
    action:
      "Built an interactive graph editor with React Flow (custom SVG nodes, drag-and-drop, undo/redo). Integrated Gemini AI to convert natural language into diagram data. Used Dagre for automatic layout.",
    result:
      "Users can design architecture diagrams through conversation, refine them visually, and save/share across sessions with MongoDB persistence.",
    tags: ["Next.js", "React Flow", "Gemini AI", "TypeScript", "MongoDB", "Express", "Redux Toolkit"],
  },
  {
    id: "databenken-geospatial",
    title: "DataBenken — Geospatial Platform",
    subtitle: "Personal project · Full-stack · Jun 2025 – Aug 2025",
    body: [
      "A geospatial data platform for exploring and analyzing location-based datasets through an interactive mapping interface.",
      "The core challenge was building a reliable data pipeline that made raw geographic data usable.",
    ],
    problem:
      "Raw geographic datasets are messy and hard to query. Users needed a clean interface to explore spatial data without knowing SQL or GIS tools.",
    action:
      "Designed a PostGIS spatial data layer for GeoJSON storage and queries. Built a Node.js ETL pipeline for ingesting and cleaning raw geographic data. Implemented JWT auth with structured error-handling middleware.",
    result:
      "A working geospatial platform with clean data ingestion, secure API, and an interactive mapping interface built on Next.js and React.",
    tags: ["Next.js", "React", "PostGIS", "Node.js", "JWT", "GeoJSON", "ETL Pipeline"],
  },
];

// ─── Working Style — from real patterns in CV ─────────────────────────────────
export const workingStyles: WorkingStyle[] = [
  {
    title: "Product minded",
    description:
      "I try to understand the real user problem before writing code. The interface should help people complete important actions, not just display data.",
  },
  {
    title: "Close to product logic",
    description:
      "My strongest work sits where user actions, business rules, API contracts, and authentication meet. That is where edge cases usually appear.",
  },
  {
    title: "Reliability focused",
    description:
      "I care about stable flows, clear error states, and consistent behavior. Software is not finished when it runs locally. It is finished when real users can trust it.",
  },
  {
    title: "Architecture-aware",
    description:
      "I think about structure, maintainability, and how frontend, backend, and data contracts connect. A screen is stronger when the engineer understands the system behind it.",
  },
];

// ─── Progress Steps ───────────────────────────────────────────────────────────
export const storyProgressSteps: StoryProgressStep[] = [
  { id: "start", label: "Start", sceneIds: ["modeSelection"] },
  { id: "curiosity", label: "Curiosity", sceneIds: ["curiosity"] },
  { id: "first-builds", label: "First Builds", sceneIds: ["firstBuilds", "technicalFoundation"] },
  {
    id: "real-products",
    label: "Real Products",
    sceneIds: ["recruiterPath", "recruiterExperience", "realProducts"],
  },
  { id: "projects", label: "Project Rooms", sceneIds: ["projectRooms"] },
  { id: "working-style", label: "Working Style", sceneIds: ["workingStyle"] },
  { id: "contact", label: "Next Chapter", sceneIds: ["nextChapter"] },
];
