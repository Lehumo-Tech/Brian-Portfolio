/**
 * Portfolio content for Brian Mokwena — 2026 Immersive 3D Portfolio.
 * Projects sourced from the real GitHub account: github.com/Lehumo-Tech
 * (8 public repositories). Live URLs verified from each repo's About section.
 */

export type SkillNode = {
  name: string;
  level: number; // 0..1 mastery
  category: "frontend" | "backend" | "ai" | "infra";
  blurb: string;
};

export type ProjectHotspot = {
  id: string;
  title: string;
  zone: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  metric?: { label: string; value: string };
  liveUrl?: string;
  repoUrl?: string;
};

export type Certification = {
  name: string;
  hours: number;
  focus: string;
};

export const profile = {
  name: "Brian Mokwena",
  role: "Full-Stack Developer & Political Tech Specialist",
  tagline: "I build secure, high-traffic platforms for political movements and regulated industries.",
  intro:
    "Full-stack engineer shipping production platforms in TypeScript, Python, and PostgreSQL — with a track record in political tech and legal-tech. I own architecture end to end: database schemas, real-time APIs, and the React interfaces people actually use under pressure.",
  location: "Johannesburg, South Africa",
  availability: "Open to senior engineering & political-tech engagements — Q1 2026",
  githubHandle: "Lehumo-Tech",
  socials: {
    github: "https://github.com/Lehumo-Tech",
    linkedin: "https://www.linkedin.com/in/brianmokwena",
    email: "mailto:jaytmokwena@gmail.com",
  },
} as const;

export const skills: SkillNode[] = [
  { name: "TypeScript", level: 0.94, category: "frontend", blurb: "Strict typing across full-stack codebases — the primary language in my shipped repos." },
  { name: "React / Next.js", level: 0.93, category: "frontend", blurb: "App Router, server components, streaming, and accessible UI at production scale." },
  { name: "Python", level: 0.88, category: "backend", blurb: "Backend services, automation, and data tooling — ~30% of my legal-tech codebase." },
  { name: "Node.js", level: 0.88, category: "backend", blurb: "REST & realtime APIs, queues, and performance-critical services." },
  { name: "PostgreSQL", level: 0.86, category: "infra", blurb: "Schema design, PL/pgSQL, indexing, and row-level security policies." },
  { name: "Supabase", level: 0.88, category: "infra", blurb: "Realtime, auth, storage, and edge functions — the backbone of the ARRC platform." },
  { name: "Tailwind CSS", level: 0.93, category: "frontend", blurb: "Design systems and responsive craft with shadcn/ui." },
  { name: "Three.js / R3F", level: 0.78, category: "frontend", blurb: "Immersive 3D web — including the experience you're scrolling through now." },
  { name: "AI Integration", level: 0.85, category: "ai", blurb: "LLM-grounded assistants, AI triage, and assisted-dev workflows." },
  { name: "DevOps / Shell", level: 0.78, category: "infra", blurb: "CI/CD, deployment automation, and infra scripting." },
];

export const certifications: Certification[] = [
  { name: "Responsive Web Design", hours: 300, focus: "Flexbox, Grid, a11y, mobile-first" },
  { name: "Front-End Development Libraries", hours: 300, focus: "React, Redux, Sass, D3" },
  { name: "Back-End Development & APIs", hours: 300, focus: "Node, Express, MongoDB, REST" },
];

export const projects: ProjectHotspot[] = [
  {
    id: "arrc",
    title: "The ARRC Platform",
    zone: "Command Center",
    tagline: "Secure digital HQ for a political movement",
    description:
      "The official digital platform for the African Radical Revolutionary Council — a secure member portal with real-time coordination, encrypted comms, and a live strategy dashboard. Built to stay online and trustworthy during high-stakes, high-traffic moments.",
    highlights: [
      "Real-time member coordination over Supabase realtime channels",
      "Role-based secure portals with row-level security policies",
      "Encrypted internal comms and a document vault",
      "Live campaign-strategy dashboard with analytics",
      "Hardened against abuse: rate limiting, audit logging, CSRF/SSRF guards",
    ],
    stack: ["JavaScript", "TypeScript", "Python", "Supabase", "PostgreSQL"],
    metric: { label: "Coordinated members", value: "5,000+" },
    liveUrl: "https://the-arrc.vercel.app",
    repoUrl: "https://github.com/Lehumo-Tech/The-Arrc",
  },
  {
    id: "legal",
    title: "Infinity Legal ZA",
    zone: "Command Center",
    tagline: "Legal-tech platform for South African practice",
    description:
      "A full-stack legal-services platform for the South African market. Combines a TypeScript front end, Python backend services, and a PostgreSQL core with PL/pgSQL business logic — built with a small team to handle real casework.",
    highlights: [
      "TypeScript front end (50% of codebase) with a Python backend (30%)",
      "PostgreSQL with PL/pgSQL for regulated business logic",
      "Case management, document workflows, and client portals",
      "Built and maintained with a 3-person team",
    ],
    stack: ["TypeScript", "Python", "PostgreSQL", "PLpgSQL", "HTML"],
    metric: { label: "Team size", value: "3 engineers" },
    liveUrl: "https://my-project-pied-two.vercel.app",
    repoUrl: "https://github.com/Lehumo-Tech/infinity-legal-za",
  },
  {
    id: "scoi",
    title: "SCOI Platform",
    zone: "Engine Room",
    tagline: "Operational platform, end to end",
    description:
      "An operational platform built on a JavaScript stack — handling coordination, data flow, and the day-to-day tooling that keeps an organisation running. Designed for reliability and clear, fast workflows.",
    highlights: [
      "End-to-end operational tooling in JavaScript",
      "Data flow and coordination workflows",
      "Built for reliability in daily use",
    ],
    stack: ["JavaScript", "Node.js", "PostgreSQL"],
    repoUrl: "https://github.com/Lehumo-Tech/SCOI-PLATFORM",
  },
  {
    id: "cge",
    title: "Carousel Growth Engine",
    zone: "Engine Room",
    tagline: "Growth & marketing automation",
    description:
      "A growth-engine project automating content carousel workflows and marketing pipelines. Shell-driven orchestration with a JavaScript layer for the parts that need to be interactive.",
    highlights: [
      "Automated content-carousel workflows",
      "Shell-driven pipeline orchestration",
      "JavaScript layer for interactive control",
    ],
    stack: ["Shell", "JavaScript"],
    repoUrl: "https://github.com/Lehumo-Tech/CGE",
  },
  {
    id: "ai-political",
    title: "AI-Assisted Dev Workflow",
    zone: "AI Nexus",
    tagline: "Shipping faster without owning the architecture",
    description:
      "My 2026 workflow fuses AI-assisted scaffolding with human-owned architecture and security. AI generates components, copy, and accessibility audits; I own the database design, the security model, and the shipping decisions. The concierge in the corner of this site is a live example.",
    highlights: [
      "AI-assisted component and copy generation with human review gates",
      "Automated a11y and SEO audits baked into CI",
      "LLM-grounded assistants like the NEXUS concierge on this site",
      "Roughly 50% reduction in time-to-launch for campaign microsites",
    ],
    stack: ["LLM SDKs", "TypeScript", "React", "Next.js"],
    metric: { label: "Launch time saved", value: "~50%" },
  },
];

export type ZoneContent = {
  id: string;
  index: number;
  kicker: string;
  title: string;
  body: string;
};

export const zones: ZoneContent[] = [
  {
    id: "genesis",
    index: 1,
    kicker: "01 — Genesis",
    title: "Brian Mokwena",
    body:
      "Full-stack developer shipping production platforms in TypeScript, Python, and PostgreSQL. 900+ hours of FreeCodeCamp certifications behind me — and real political-tech and legal-tech platforms in production.",
  },
  {
    id: "command",
    index: 2,
    kicker: "02 — Command Center",
    title: "Platforms that hold under pressure",
    body:
      "I build the digital infrastructure political movements and legal practices rely on. The ARRC platform and Infinity Legal ZA are both live — secure portals, real-time coordination, and the kind of hardening that matters when the stakes are high.",
  },
  {
    id: "engine",
    index: 3,
    kicker: "03 — Engine Room",
    title: "A working full-stack arsenal",
    body:
      "TypeScript, Python, Node, PostgreSQL, Supabase. Across eight public repositories I ship typed APIs, real-time subscriptions, and the database schemas that hold the whole thing up. Tap any node for the stack in depth.",
  },
  {
    id: "nexus",
    index: 4,
    kicker: "04 — AI Nexus",
    title: "AI that ships, with humans owning architecture",
    body:
      "In 2026 I use AI to scaffold faster — components, copy, accessibility audits — while I keep hold of the parts that can't be delegated: database design, security, and the decision to ship. The assistant in the corner of this page is running that workflow live.",
  },
  {
    id: "terminal",
    index: 5,
    kicker: "05 — Terminal",
    title: "Let's build something that lasts",
    body:
      "If you're hiring for a senior engineering role, commissioning a political-tech platform, or want to talk AI-assisted delivery — leave a message. I read every one and reply within a day.",
  },
];
