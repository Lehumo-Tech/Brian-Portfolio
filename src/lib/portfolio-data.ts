/**
 * Portfolio content for Brian Mokwena — 2026 Immersive 3D Portfolio.
 * Acts as the "CMS" layer (FR3 dynamic content) — sourced locally for resilience,
 * structured so it could be swapped for a Prisma/Supabase table without touching UI.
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
};

export type Certification = {
  name: string;
  hours: number;
  focus: string;
};

export const profile = {
  name: "Brian Mokwena",
  role: "Full-Stack Web Developer & Political Tech Specialist",
  tagline: "Innovating at the intersection of Code and Political Strategy.",
  intro:
    "I architect secure, high-impact digital infrastructure for political movements and ambitious products — merging production-grade React/Node engineering with pioneering AI-assisted workflows.",
  location: "Johannesburg, South Africa",
  availability: "Open to senior engineering & political-tech engagements — 2026",
  socials: {
    github: "https://github.com/brianmokwena",
    linkedin: "https://www.linkedin.com/in/brianmokwena",
    email: "mailto:brian@mokwena.dev",
  },
} as const;

export const skills: SkillNode[] = [
  { name: "React", level: 0.95, category: "frontend", blurb: "React 19, RSC, suspense streaming, concurrent features." },
  { name: "Next.js", level: 0.93, category: "frontend", blurb: "App Router, server actions, edge runtime, ISR." },
  { name: "TypeScript", level: 0.92, category: "frontend", blurb: "Strict typing, generics, advanced inference." },
  { name: "Tailwind CSS", level: 0.94, category: "frontend", blurb: "Design systems, shadcn/ui, responsive craft." },
  { name: "Node.js", level: 0.9, category: "backend", blurb: "REST & realtime APIs, streams, performance tuning." },
  { name: "Express", level: 0.86, category: "backend", blurb: "Middleware design, auth, rate limiting." },
  { name: "PostgreSQL", level: 0.85, category: "infra", blurb: "Schema design, indexing, RLS policies." },
  { name: "Supabase", level: 0.9, category: "infra", blurb: "Realtime, auth, storage, edge functions." },
  { name: "Prisma", level: 0.88, category: "infra", blurb: "Type-safe ORM, migrations, relations." },
  { name: "Lovable AI", level: 0.82, category: "ai", blurb: "Pioneering AI-assisted political web dev." },
  { name: "Qwen Workflows", level: 0.8, category: "ai", blurb: "2026 AI dev orchestration pipelines." },
  { name: "Three.js / R3F", level: 0.78, category: "frontend", blurb: "Immersive 3D, GSAP scroll choreography." },
];

export const certifications: Certification[] = [
  { name: "Responsive Web Design", hours: 300, focus: "Flexbox, Grid, a11y, mobile-first" },
  { name: "Front-End Development Libraries", hours: 300, focus: "React, Redux, Sass, D3" },
  { name: "Back-End Development & APIs", hours: 300, focus: "Node, Express, MongoDB, REST" },
];

export const projects: ProjectHotspot[] = [
  {
    id: "arrc",
    title: "ARRC Online Platform",
    zone: "Command Center",
    tagline: "Secure digital HQ for a political movement",
    description:
      "Architected and shipped the official digital platform for the African Radical Revolutionary Council (ARRC). A secure member portal with real-time coordination, encrypted comms, and a strategy dashboard — built to withstand high-stakes, high-traffic moments.",
    highlights: [
      "Real-time member management over Supabase realtime channels",
      "Role-based secure portals with row-level security policies",
      "Encrypted internal comms & document vault",
      "Live campaign strategy dashboard with analytics",
      "Hardened against abuse: rate limiting, audit logging, CSRF/SSRF guards",
    ],
    stack: ["React", "Node.js", "Supabase", "PostgreSQL", "Tailwind"],
    metric: { label: "Coordinated members", value: "5,000+" },
  },
  {
    id: "ai-political",
    title: "Lovable AI Political Web Dev",
    zone: "AI Nexus",
    tagline: "Pioneering AI in political digital strategy",
    description:
      "A 2026 workflow that fuses Lovable AI with Qwen orchestration to ship campaign-grade web experiences in days, not months. AI generates scaffolds, copy, and accessibility audits; engineers own architecture and security.",
    highlights: [
      "AI-assisted component & copy generation with human review gates",
      "Automated a11y + SEO audits baked into CI",
      "Qwen 3.7 orchestration for multi-step dev pipelines",
      "50%+ reduction in time-to-launch for campaign microsites",
    ],
    stack: ["Lovable AI", "Qwen 3.7", "React", "Next.js"],
    metric: { label: "Launch time saved", value: "~50%" },
  },
  {
    id: "engine",
    title: "Full-Stack Engine",
    zone: "Engine Room",
    tagline: "Production-grade API & data architecture",
    description:
      "A reusable full-stack foundation: typed REST APIs, realtime subscriptions, queue-backed jobs, and observability. Battle-tested across product and political-tech workloads.",
    highlights: [
      "Type-safe REST + realtime APIs (Node/Express)",
      "PostgreSQL schema design with Prisma migrations",
      "Job queues, caching, and structured logging",
      "CI/CD with preview environments",
    ],
    stack: ["Node.js", "Express", "PostgreSQL", "Prisma", "Redis"],
    metric: { label: "Avg API p95", value: "<120ms" },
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
    kicker: "Zone 01 — Genesis",
    title: "Where code meets conviction",
    body:
      "900+ hours of FreeCodeCamp certifications — Front-End, Back-End, and Responsive Design — assembled into a single, deliberate practice: building technology that moves people and movements.",
  },
  {
    id: "command",
    index: 2,
    kicker: "Zone 02 — Command Center",
    title: "The ARRC War Room",
    body:
      "I architected the official digital platform for the African Radical Revolutionary Council — a secure, real-time command center for member coordination, encrypted comms, and live strategy.",
  },
  {
    id: "engine",
    index: 3,
    kicker: "Zone 03 — Engine Room",
    title: "A full-stack arsenal, tuned for scale",
    body:
      "React, Node.js, PostgreSQL, Supabase, Prisma. Typed APIs, realtime subscriptions, hardened auth, and observability — the engine that powers both products and political infrastructure.",
  },
  {
    id: "nexus",
    index: 4,
    kicker: "Zone 04 — AI Nexus",
    title: "Pioneering AI in political web dev",
    body:
      "In 2026 I orchestrate Lovable AI and Qwen 3.7 to ship campaign-grade experiences in days — with human-owned architecture, security, and accessibility as non-negotiable gates.",
  },
  {
    id: "terminal",
    index: 5,
    kicker: "Zone 05 — Terminal",
    title: "Let's build something transformative",
    body:
      "Recruiters, campaign directors, and fellow innovators — if you're building at the intersection of code and strategy, let's connect and create transformative digital experiences together.",
  },
];
