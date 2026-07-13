# Worklog — Brian Mokwena 2026 Immersive 3D Portfolio

Project: Scroll-driven 3D portfolio (5 zones) built on Next.js 16 + React Three Fiber + Drei + GSAP.
Adapted from PRD: Vite→Next.js 16, Supabase→Prisma/SQLite, keeping R3F/GSAP/Tailwind vision.

---
Task ID: 1
Agent: orchestrator (main)
Task: Install 3D stack dependencies

Work Log:
- Inspected existing package.json (Next 16.1.1, React 19, Tailwind 4, shadcn/ui, z-ai-web-dev-sdk, Prisma already present)
- Confirmed dev server running on port 3000
- Installing: three, @react-three/fiber, @react-three/drei, @react-three/postprocessing, gsap, maath, @types/three(dev)

Stage Summary:
- 3D + animation dependencies added to the project.

---
Task ID: 2-17
Agent: orchestrator (main)
Task: Build, integrate, and verify the complete immersive 3D portfolio (data layer, scroll engine, 5 zones, overlays, hotspots, preloader, navbar, contact form, AI assistant, a11y/SEO/responsive, end-to-end verification).

Work Log:
- Data layer: created `src/lib/portfolio-data.ts` (profile, skills, certifications, projects, zone content) and `src/lib/scene-config.ts` (zone waypoints, scrollToCamera, zoneFade with first/last-zone hold). Added `ContactMessage` model to Prisma + `db:push`.
- Scroll engine: `src/lib/scroll-store.ts` (Zustand for discrete UI state + mutable `scrollState` ref for per-frame camera, zero React re-renders). `CameraRig.tsx` smooths scroll + lerps camera through 5 zone waypoints (FR1).
- Zones (procedural, no external assets): Genesis (particle monolith + 3 FCC cert rings), Command Center (holographic radar table + rotating rings + ARRC octahedron + secure network nodes/links/traveling pulses), Engine Room (cyberpunk server racks + floating labeled tech nodes + data-flow corridor), AI Nexus (fluid neural network with drifting nodes / rebuilt synapses / traveling pulses), Terminal (desk + glowing green screen + emissive line bars + blinking cursor).
- Shared: `useZone.ts` (per-zone fade/local-progress hook), `Hotspot.tsx` (raycast-clickable 3D marker + accessible HTML label gated on zone fade), `Atmosphere.tsx` (fog + starfield + corridor lights), `Effects.tsx` (bloom + vignette, quality-gated).
- DOM: `OverlayLayer.tsx` (semantic <section>/<article>/<h1> per zone, opacity driven by a single rAF loop writing refs — full resume copy for SEO/a11y), `HotspotModal.tsx` (shadcn Dialog with project details), `Navbar.tsx` (brand + zone nav + scroll-progress bar + AI toggle), `Preloader.tsx` (skill-compilation boot sequence), `ContactTerminal.tsx` (form → /api/contact), `AssistantChat.tsx` (NEXUS concierge → /api/chat).
- Backend: `/api/chat` (LLM grounded in Brian's resume, multi-turn) and `/api/contact` (Prisma insert + LLM triage summary) using z-ai-web-dev-sdk.
- Lint fixes: R3F camera mutations moved to ref vectors (react-hooks/immutability), overlay ref-array pattern replaced with callback refs, removed setState-in-effect anti-pattern, removed unused drei `<Text>` (was suspending on font fetch and blanking the scene — replaced with Html labels + emissive line bars).
- Key debugging: 3D scene initially rendered black. Root causes found via Agent Browser bisection: (a) drei `<Text>` suspended on network font fetch inside a shared Suspense → blanked whole scene; (b) Tailwind v4 dropped `!fixed` prefix syntax → canvas wasn't fixed (moved to inline `style`); (c) buffer-attribute `getAttribute` could be undefined on first frame → added defensive guards in all zones. Verified via screenshot+VLM (readPixels invalid without preserveDrawingBuffer).

Stage Summary:
- All 5 zones render & are VLM-verified (monolith+particles, ARRC war room, engine racks+tech nodes, neural network, terminal desk).
- Golden path verified in Agent Browser: ARRC hotspot click opens modal; AI assistant returns grounded LLM responses ("Brian available Q1 2026…"); contact form persists to Prisma + generates AI triage summary ("🟡 Engineering role · low · …"); both POST routes return 200.
- Mobile (iPhone 14) responsive confirmed; footer sits naturally at end of scroll (no overlap); clean page load with no console/hydration errors; `bun run lint` clean.
- Stack delivered: Next.js 16 + R3F + Drei + postprocessing + GSAP-style scroll + Prisma/SQLite + z-ai-web-dev-sdk (LLM) + shadcn/ui + Tailwind 4. Cyberpunk palette (cyan/teal/emerald/amber/magenta) — no indigo/blue per design rules.
