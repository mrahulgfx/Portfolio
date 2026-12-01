export const profile = {
  name: "Rahul Mishra",
  firstName: "Rahul",
  lastName: "Mishra",
  role: "Software Engineer",
  roleLong: "Software Engineer · Full Stack Developer",
  eyebrow: "Software Engineer · Full Stack Developer",
  location: "Rourkela, Odisha · IN",
  experienceYears: "1.8",
  workModes: "On-site, hybrid & remote",
  email: "mrahuls104@gmail.com",
  github: "https://github.com/mrahulgfx",
  githubHandle: "mrahulgfx",
  linkedin: "https://www.linkedin.com/in/rahulmishra-dev/",
  linkedinHandle: "rahulmishra-dev",
  blog: "https://effortlesswithrahul.hashnode.dev/",
  siteUrl: "https://www.mrahuls.in/",
  tagline: "Building products from architecture to deployment.",
  lede: "Full-Stack Software Engineer with 1.8 years building enterprise apps, AI-powered products and reliable full-stack systems.",
  heroChips: ["React.js", "Node.js", "TypeScript", "PostgreSQL", "Python"],
  availability: {
    open: true,
    openLabel: "Open to Software Engineering opportunities",
    shortLabel: "Open to software roles",
    busyLabel: "Currently focused on shipping",
  },
} as const;

export const navLinks = [
  { label: "Work", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Writing", href: "/#writing" },
  { label: "Contact", href: "/#contact" },
] as const;

export const about = {
  title: "Engineering across the full stack.",
  lede: "I'm a Software Engineer with 1.8 years of experience building enterprise web applications with React, Next.js and TypeScript — most recently at Aptus Data Labs.",
  paragraphs: [
    "At Aptus I shipped a production GenAI chatbot and an audit & compliance platform: reusable UI components, role-based access control, REST API integration, framework migrations, and end-to-end testing with Jest and Playwright — with CI/CD via GitHub Actions and Docker.",
    "I enjoy working across the entire development lifecycle — from requirements and architecture to implementation, testing, debugging, and deployment — and I'm increasingly focused on AI-powered products and data-driven systems.",
  ],
  note: "My foundation is a B.Tech in Electrical & Electronics Engineering — where I learned to reason about systems, constraints, and signals. That habit of thinking in systems is what I now apply to software.",
  focus: [
    {
      label: "Disciplines",
      items: ["Full-stack engineering", "System design", "AI applications"],
    },
    {
      label: "Tools",
      items: ["Next.js & React", "TypeScript", "PostgreSQL", "Testing & CI/CD"],
    },
  ],
};

export type Job = {
  chip: string;
  current?: boolean;
  when?: string;
  role: string;
  org: string;
  /** Titles held at this company, oldest first (rendered as a promotion path). */
  progression?: { title: string; when: string }[];
  points: string[];
  tags: string[];
  accentTags?: boolean;
};

export const experience: Job[] = [
  {
    chip: "Full-time",
    when: "Jan 2025 — Oct 2026",
    role: "Full Stack Engineer",
    org: "Aptus Data Labs",
    progression: [
      { title: "Intern", when: "Jan – Jun 2025" },
      { title: "Junior Software Engineer", when: "Jul 2025 – Jul 2026" },
      { title: "Full Stack Engineer", when: "Jul – Oct 2026" },
    ],
    points: [
      "One of two core frontend developers on an enterprise GenAI chatbot — carried it from first version to production.",
      "Built core chat features: conversation workspace, search, file upload, model selection, and voice input with live transcription.",
      "Built a mobile-responsive admin and analytics dashboard for managing users, roles, permissions, and agents.",
      "Set up the frontend architecture for an audit & compliance platform and co-developed Planning, Assignments, Programs, Controls and Execution with multi-level approval workflows.",
      "Implemented role-based access control (RBAC) and improved data handling across organisation switches.",
      "Migrated a production frontend from Create React App to Next.js; introduced Vitest, Docker and GitHub Actions CI/CD.",
      "Wrote unit and E2E tests with Jest and Playwright and resolved SonarQube code-quality findings.",
      "Designed and built the company website in Webflow to WCAG guidelines, with HubSpot integration and a resume parser for the careers form.",
    ],
    tags: ["Next.js", "React.js", "TypeScript", "MUI", "Jest & Playwright", "FastAPI", "Docker", "GitHub Actions"],
    accentTags: true,
  },
  {
    chip: "Course",
    // TODO: confirm the Codebeat course start/end dates, then add `when` here.
    role: "Web Development Course",
    org: "Codebeat",
    points: [
      "Built a pharmacy web application frontend in React, bundled with Vite.",
      "Implemented the backend using Node.js and Express.js.",
      "Adopted Git and GitHub for version control and collaboration.",
      "Deployed the application to production on Vercel.",
    ],
    tags: ["React", "Vite", "Node.js", "Express.js", "Git", "Vercel"],
  },
  {
    chip: "Course",
    when: "Jul 2024",
    role: "Core Java Course",
    org: "Internship Studio",
    points: [
      "Built a menu-driven pizza billing application in core and advanced Java.",
      "Applied class overriding and overloading to model the order and billing flow.",
      "Generated itemised bills from user-selected menu orders.",
    ],
    tags: ["Java", "OOP"],
  },
  {
    chip: "Course",
    when: "Aug 2022",
    role: "Core Java Course",
    org: "Syllogistek Systems",
    points: [
      "Built a menu-driven student record system in core Java.",
      "Connected the application to MySQL over JDBC for persistence.",
      "Exposed create and read operations on student records through the menu interface.",
    ],
    tags: ["Java", "JDBC", "MySQL"],
  },
];

export const education = {
  degree: "B.Tech — Electrical & Electronics Engineering",
  org: "Silicon University (formerly SIT), Bhubaneswar",
  when: "2021 — 2025",
  cgpa: "7.73 / 10",
};

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  status: "live" | "design";
  statusLabel: string;
  /** Older work: listed under "Earlier work" on /projects, hidden on the homepage. */
  archived?: boolean;
  tech: { label: string; kind?: "react" | "node" | "db" | "muted" }[];
  highlights?: string[];
  actions?: { label: string; href: string; primary?: boolean }[];
  caseStudy?: string;
  note?: string;
  /**
   * TODO: add a real screenshot under /public/projects/<name>.png to replace
   * the placeholder mockup. When present, ProjectScreen renders it instead.
   */
  image?: string;
  mockup: "cinepulse" | "pharmacy" | "worktrack" | "gemini" | "chatbot";
};

export const projects: Project[] = [
  {
    id: "supportiq",
    title: "SupportIQ",
    subtitle: "AI customer support platform",
    desc:
      "One script tag adds an AI support assistant to any website. It answers from your own docs with cited sources (pgvector + full-text hybrid search), triages every conversation with an LLM, hands off to a human when needed, and gives the team an inbox with an AI copilot and analytics.",
    status: "live",
    // The demo (support-iq-puce.vercel.app) returns 404 as of 2026-11-20, so the
    // Live Demo action is left out.
    // TODO: redeploy, then restore statusLabel "Live", add the Live Demo action
    // and a real screenshot as `image`.
    statusLabel: "Shipped",
    tech: [
      { label: "Next.js 16", kind: "react" },
      { label: "React 19", kind: "react" },
      { label: "PostgreSQL + pgvector", kind: "db" },
      { label: "Prisma 7" },
      { label: "OpenRouter API" },
      { label: "TypeScript" },
    ],
    highlights: [
      "RAG answers with citations from hybrid vector + full-text search",
      "LLM triage with automatic human handoff",
      "Agent inbox with an AI reply copilot",
      "Works fully offline without an API key",
    ],
    actions: [
      // { label: "Live Demo", href: "https://support-iq-puce.vercel.app", primary: true },
      { label: "Source", href: "https://github.com/mrahulgfx/SupportIQ", primary: true },
    ],
    caseStudy: "supportiq",
    mockup: "chatbot",
  },
  {
    id: "hourweft",
    title: "Hourweft",
    subtitle: "Work-log & timesheet platform",
    desc:
      "A full-stack timesheet app: log daily work against projects, review it in day, week and month views, import existing Excel/PDF timesheets with an editable preview, and export formatted reports — Next.js over an Express and PostgreSQL API.",
    status: "live",
    // Not deployed yet (README, 2026-11-19), so only the Source action is shown.
    // TODO: add a Live Demo action and a real screenshot once it's deployed.
    statusLabel: "Shipped",
    tech: [
      { label: "Next.js 16", kind: "react" },
      { label: "Express 5", kind: "node" },
      { label: "PostgreSQL", kind: "db" },
      { label: "Prisma" },
      { label: "TypeScript" },
      { label: "JWT" },
    ],
    actions: [
      { label: "Source", href: "https://github.com/mrahulgfx/Hourweft", primary: true },
    ],
    caseStudy: "hourweft",
    mockup: "worktrack",
  },
  {
    id: "gemini",
    title: "Lumina",
    subtitle: "Full-stack AI chat assistant",
    desc:
      "An AI assistant on Google's Gemini API with streaming answers, saved and searchable conversations, web search with citations, and image generation — React over an Express and Postgres backend.",
    status: "live",
    // The Vercel deployment (gemini-clone-five-mu.vercel.app) returns
    // DEPLOYMENT_NOT_FOUND as of 2026-11-09, so the Live Demo action is removed.
    // TODO: redeploy, then restore statusLabel "Live" and the Live Demo action.
    statusLabel: "Shipped",
    tech: [
      { label: "React 18", kind: "react" },
      { label: "Express", kind: "node" },
      { label: "Postgres", kind: "db" },
      { label: "Gemini API" },
      { label: "TypeScript" },
    ],
    actions: [
      { label: "Source", href: "https://github.com/mrahulgfx/lumina", primary: true },
    ],
    caseStudy: "lumina",
    // Real screenshot of the landing page, taken from the repo running locally (2026-11-09).
    image: "/projects/lumina.webp",
    mockup: "gemini",
  },
  {
    id: "cinepulse",
    title: "CinePulse",
    subtitle: "Movie discovery & watchlist platform",
    desc: "A full-stack platform for discovering movies, managing watchlists, tracking viewing activity, and analysing personal viewing habits — four watchlist states, star ratings, and an analytics dashboard over a normalised PostgreSQL schema.",
    status: "live",
    statusLabel: "Production",
    tech: [
      { label: "React 19", kind: "react" },
      { label: "Express 5", kind: "node" },
      { label: "PostgreSQL", kind: "db" },
      { label: "Prisma 7" },
      { label: "JWT Auth" },
      { label: "Zod" },
    ],
    highlights: [
      "Cookie-based authentication with httpOnly JWT",
      "Normalised relational architecture with Prisma migrations",
      "Full-text search and advanced filtering",
      "Viewing analytics with completion tracking",
    ],
    actions: [{ label: "Live Demo", href: "https://cinepulse-frontend.mrahuls104.workers.dev", primary: true }],
    // TODO: add a Source action once the repo is public
    caseStudy: "cinepulse",
    // Real screenshot of the live sign-in page (the catalogue needs an account), 2026-11-09.
    image: "/projects/cinepulse.webp",
    mockup: "cinepulse",
  },
  {
    id: "pharmacy",
    // Course capstone: kept on /projects under "Earlier work", off the homepage.
    archived: true,
    title: "MediCart",
    subtitle: "Online pharmacy storefront",
    desc: "Category-driven pharmacy platform with medicine catalog, cart management via React Context, pincode serviceability check, and JWT-secured authentication.",
    status: "live",
    // The deployment (pharmacy-app-six.vercel.app) shows "Application error: a
    // server-side exception has occurred" on its home page as of 2026-11-09, so
    // the Live Demo action is removed.
    // TODO: fix the deployment, then restore statusLabel "Live" and the Live Demo action.
    statusLabel: "Shipped",
    tech: [
      { label: "React", kind: "react" },
      { label: "Express", kind: "node" },
      { label: "MongoDB", kind: "db" },
      { label: "JWT" },
    ],
    actions: [
      { label: "Source", href: "https://github.com/mrahulgfx/Pharvia", primary: true },
    ],
    caseStudy: "pharmacy",
    // Real screenshot, taken from the repo's client running locally (2026-11-09).
    image: "/projects/medicart.webp",
    mockup: "pharmacy",
  },
];

// Grouped by capability. Every tag here is one already listed before the regroup.
export const skills = [
  {
    title: "Frontend",
    desc: "Production UIs in React and Next.js, typed end to end.",
    tags: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "Backend & APIs",
    desc: "REST architecture, auth and validation; Java and Python from earlier engineering.",
    tags: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT", "Zod", "Python", "Java"],
  },
  {
    title: "Data",
    desc: "Relational modelling, migrations and type-safe queries.",
    tags: ["PostgreSQL", "Prisma", "SQL"],
  },
  {
    title: "Cloud & DevOps",
    desc: "Containerised builds and CI/CD pipelines.",
    tags: ["Docker", "GitHub Actions"],
  },
  {
    title: "Testing",
    desc: "Unit, E2E, and CI pipelines that keep refactors safe.",
    tags: ["Jest", "Playwright", "Vitest", "SonarQube"],
  },
  {
    title: "AI",
    tag: "exploring",
    desc: "LLM interfaces, retrieval-augmented features, and data-driven products.",
    tags: ["Gemini API", "OpenAI API", "Chatbot interfaces", "Vector search", "RAG patterns"],
  },
];

export const writing = {
  eyebrow: "Technical writing / research",
  // TODO: add more posts here as they're published (title, body, href, date, reading time).
  posts: [
    {
      title: "AI-driven banking compliance and autonomous oversight",
      body: "A written exploration of how autonomous systems could take on continuous compliance monitoring in banking — where the oversight burden is constant, the rules are explicit, and the audit trail matters as much as the decision.",
      href: "https://effortlesswithrahul.hashnode.dev/",
      topics: ["AI", "Compliance", "Oversight"],
    },
  ],
};

/**
 * Curated one-line descriptions keyed by GitHub repository name. GitHub's API
 * descriptions are often empty or generic; these override them. Any repo that
 * has neither a curated description nor an API description is hidden from the
 * homepage list.
 *
 * TODO: review names and copy for the repositories that should appear.
 */
export const githubRepoDescriptions: Record<string, string> = {
  Pharvia:
    "Online pharmacy storefront with catalog, cart, pincode serviceability and JWT auth.",
  lumina:
    "Full-stack Gemini chat assistant with streaming, saved chats and web search.",
  Hourweft:
    "Work-log and timesheet app with day/week/month views and Excel/PDF import and export.",
  SupportIQ:
    "AI customer support platform: embeddable widget, RAG answers, LLM triage and human handoff.",
};

/**
 * Product names shown in place of raw GitHub repository names (the repo name
 * is still shown underneath, since that's what the link opens).
 */
export const githubDisplayNames: Record<string, string> = {
  Pharvia: "MediCart",
  lumina: "Lumina",
};

/**
 * Repos whose GitHub "homepage" deployment is currently offline. Their "Live"
 * badge is hidden so the GitHub section never advertises a dead link.
 * Remove a name once its deployment is back up.
 */
// Pharvia's demo returns 200 but shows "Application error" (checked 2026-12-01);
// Portfolio's homepage field still points at the dead resume-2024-portfolio URL.
export const githubOfflineHomepages = new Set<string>(["lumina", "SupportIQ", "Pharvia", "Portfolio"]);

export const contact = {
  title: "Let's build something useful.",
  lede: "I'm always interested in discussing software engineering, full-stack development, interesting technical problems, and opportunities to build impactful products. Available to join immediately — open to on-site, hybrid and remote roles.",
};
