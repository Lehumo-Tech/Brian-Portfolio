# Brian Mokwena — 2026 Immersive 3D Portfolio

A scroll-driven, 3D interactive portfolio built with Next.js 16, React Three Fiber, GSAP ScrollTrigger, and the Z.ai AI skills. The site flies the camera through five cinematic "zones" — Genesis, Command Center, Engine Room, AI Nexus, and Terminal — each representing a chapter of Brian's career as a Full-Stack Developer & Political Tech Specialist.

![Portfolio](public/brian-profile.png)

## ✨ Features

- **5-zone 3D scroll narrative** — a procedural Three.js scene per zone (particle monolith, holographic ARRC war room, cyberpunk engine room, fluid neural network, glowing terminal desk), each with AI-generated ambient textures
- **GSAP ScrollTrigger** drives the camera with buttery, momentum-aware scrubbing
- **Interactive 3D hotspots** — clickable nodes open DOM modals with real project details (ARRC, Infinity Legal ZA, SCOI, Carousel Growth Engine)
- **AI concierge ("NEXUS")** — a floating chat assistant grounded in Brian's resume via the Z.ai LLM skill
- **Contact terminal** — submissions persist to Prisma + generate an AI triage summary + forward to `jaytmokwena@gmail.com` via Gmail SMTP
- **Mobile-first** — responsive layout, iOS safe-area aware, device-tier-adaptive 3D quality, mobile bottom zone-nav
- **Real projects** — sourced from [github.com/Lehumo-Tech](https://github.com/Lehumo-Tech), with live-site + code links
- **Accessibility** — semantic HTML overlays, ARIA labels, keyboard-focusable hotspots, `prefers-reduced-motion` support

## 🛠 Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript 5
- **3D:** Three.js, @react-three/fiber, @react-three/drei, @react-three/postprocessing
- **Animation:** GSAP 3 (ScrollTrigger)
- **Styling:** Tailwind CSS 4 + shadcn/ui (New York)
- **Database:** Prisma ORM (SQLite)
- **AI:** z-ai-web-dev-sdk (LLM concierge + contact triage)
- **Email:** Nodemailer (Gmail SMTP)

## 🚀 Getting Started

```bash
# Install dependencies
bun install

# Set up the database
bun run db:push

# Start the dev server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Email forwarding (optional)

To receive contact-form submissions in your inbox, copy `.env.example` to `.env` and fill in a [Gmail App Password](https://myaccount.google.com/apppasswords):

```bash
cp .env.example .env
# edit .env → set SMTP_PASS to your 16-char Gmail App Password
```

Until configured, submissions still save to the database (no data loss).

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── chat/         # NEXUS AI concierge (LLM, grounded in resume)
│   │   └── contact/      # Contact form (Prisma + AI triage + email)
│   ├── layout.tsx        # Metadata + viewport
│   └── page.tsx          # Portfolio entry
├── components/
│   └── portfolio/
│       ├── zones/        # The 5 Three.js zones
│       ├── three/        # Shared 3D primitives (Hotspot, ZoneBackdrop, useZone)
│       ├── CameraRig.tsx        # Scroll-driven camera
│       ├── GsapScrollProvider.tsx  # GSAP ScrollTrigger integration
│       ├── OverlayLayer.tsx     # Synchronized DOM overlays
│       ├── Navbar.tsx           # Top nav + mobile bottom nav
│       ├── Preloader.tsx        # Boot sequence
│       ├── HotspotModal.tsx     # Project detail modal
│       ├── AssistantChat.tsx    # NEXUS chat widget
│       └── ContactTerminal.tsx  # Zone 5 contact form
└── lib/
    ├── portfolio-data.ts  # Profile, skills, projects, zone content
    ├── scene-config.ts    # Zone waypoints + camera path math
    ├── scroll-store.ts    # Zustand + mutable scroll state
    └── email.ts           # Gmail SMTP forwarding
```

## 📝 License

MIT — Brian Mokwena
