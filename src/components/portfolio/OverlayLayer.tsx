"use client";

import { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";
import { scrollState } from "@/lib/scroll-store";
import { ZONES, zoneFade } from "@/lib/scene-config";
import { zones as zoneContent, profile, skills, certifications, projects } from "@/lib/portfolio-data";
import { palette } from "@/lib/scene-config";
import { ContactTerminal } from "./ContactTerminal";

/**
 * Fixed DOM overlay layer sitting above the WebGL canvas (FR2/SEO/a11y).
 * Each zone renders full-viewport semantic HTML that fades in/out as the camera
 * flies through its scroll window. Opacity is driven by a single rAF loop
 * writing to refs — zero React re-renders per frame.
 *
 * The full resume copy lives here in semantic HTML so crawlers and screen
 * readers see the complete narrative despite the 3D presentation.
 */
export function OverlayLayer() {
  const refs = useRef<(HTMLElement | null)[]>([]);

  const register = (index: number) => (el: HTMLElement | null) => {
    refs.current[index] = el;
  };

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const g = scrollState.smooth;
      for (let i = 0; i < ZONES.length; i++) {
        const el = refs.current[i];
        if (!el) continue;
        const o = zoneFade(g, i);
        el.style.opacity = o.toFixed(3);
        el.style.transform = `translateY(${(1 - o) * 20}px)`;
        el.style.pointerEvents = o > 0.4 ? "auto" : "none";
        el.style.visibility = o > 0.01 ? "visible" : "hidden";
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-10" aria-hidden={false}>
      {/* Zone 1 — Genesis (hero with portrait) */}
      <ZoneSection index={0} onRef={register(0)} accent={palette.cyan}>
        <div className="grid w-full max-w-5xl grid-cols-1 items-center gap-6 sm:gap-10 md:grid-cols-[1.25fr_1fr]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-cyan-300/70 sm:text-[11px]">
              {profile.location} · {profile.availability.split("—")[0].trim()}
            </p>
            <h1 className="mt-3 text-balance text-5xl font-bold leading-[0.98] tracking-tight text-white sm:text-6xl md:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-3 text-base font-semibold text-cyan-200 sm:text-lg md:text-xl">
              {profile.role}
            </p>
            <p className="mt-5 max-w-lg text-[13px] leading-[1.7] text-slate-200/90 sm:text-sm md:text-[15px]">
              I ship production platforms in TypeScript, Python &amp; PostgreSQL — including the ARRC political
              platform and Infinity Legal ZA. 900+ hours of FreeCodeCamp behind me, real systems in production.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="FreeCodeCamp certifications">
              {certifications.map((c) => (
                <li
                  key={c.name}
                  className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 text-[11px] font-medium text-cyan-100/90 backdrop-blur-sm"
                >
                  {c.name}
                </li>
              ))}
            </ul>
            {/* scroll cue — a real, visible animated nudge */}
            <a
              href="#scroll"
              onClick={(e) => {
                e.preventDefault();
                const max = document.documentElement.scrollHeight - window.innerHeight;
                window.scrollTo({ top: max * 0.2, behavior: "smooth" });
              }}
              className="pointer-events-auto mt-9 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2.5 text-sm font-medium text-cyan-100 backdrop-blur-sm transition-all hover:border-cyan-400/70 hover:bg-cyan-400/20"
            >
              <span className="flex h-5 w-5 items-center justify-center">
                <span className="flex h-2 w-3 justify-center rounded-sm border-b-2 border-l-2 border-r-2 border-cyan-300/80 pt-0.5">
                  <span className="h-1 w-0.5 animate-bounce rounded-full bg-cyan-300" />
                </span>
              </span>
              Scroll to enter the narrative
            </a>
          </div>

          {/* Portrait — soft-glow, melts into the scene (no harsh border) */}
          <div className="relative mx-auto w-full max-w-[220px] sm:max-w-[280px] md:max-w-none">
            {/* ambient halo behind the portrait, zone-coloured (subtle) */}
            <div
              className="pointer-events-none absolute -inset-8 rounded-full opacity-40 blur-3xl"
              style={{ background: "radial-gradient(circle at 50% 40%, rgba(34,211,238,0.4), transparent 65%)" }}
            />
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-[16px]"
              style={{
                boxShadow: "0 24px 70px -24px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.05)",
              }}
            >
              <img
                src="/brian-profile.png"
                alt="Portrait of Brian Mokwena"
                className="h-full w-full object-cover"
                loading="eager"
              />
              {/* softer, longer bottom fade so the portrait dissolves into the scene */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{ background: "linear-gradient(180deg, transparent 45%, rgba(4,6,10,0.5) 78%, rgba(4,6,10,0.95) 100%)" }}
              />
              {/* status chip floating on the fade */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
                <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-black/50 px-3 py-1 text-[10px] font-medium text-emerald-200 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Available Q1 2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </ZoneSection>

      {/* Zone 2 — Command Center */}
      <ZoneSection index={1} onRef={register(1)} accent={palette.amber} align="left">
        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-amber-300/75 sm:text-[11px]">
          {zoneContent[1].kicker}
        </p>
        <h2 className="mt-3 text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl md:text-6xl">
          {zoneContent[1].title}
        </h2>
        <p className="mt-5 max-w-xl text-[13px] leading-[1.7] text-slate-200/90 sm:text-sm md:text-[15px]">
          {zoneContent[1].body}
        </p>

        <div className="mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
          <ProjectCard project={projects[0]} accent={palette.amber} />
          <ProjectCard project={projects[1]} accent={palette.cyan} />
        </div>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/5 px-3 py-1.5 text-[11px] text-amber-200/85 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
          Tap the glowing ARRC node in the war room for full details — or open the live sites above.
        </p>
      </ZoneSection>

      {/* Zone 3 — Engine Room */}
      <ZoneSection index={2} onRef={register(2)} accent={palette.emerald} align="right">
        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-emerald-300/75 sm:text-[11px]">
          {zoneContent[2].kicker}
        </p>
        <h2 className="mt-3 text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl md:text-6xl">
          {zoneContent[2].title}
        </h2>
        <p className="mt-5 max-w-xl text-[13px] leading-[1.7] text-slate-200/90 sm:text-sm md:text-[15px]">
          {zoneContent[2].body}
        </p>
        <ul className="mt-7 grid max-w-2xl grid-cols-2 gap-2 sm:grid-cols-3" aria-label="Technical skills">
          {skills.map((s) => (
            <li
              key={s.name}
              className="group rounded-lg border border-emerald-400/20 bg-emerald-950/20 px-3 py-2 backdrop-blur-sm transition-colors hover:border-emerald-400/50"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-[13px] font-medium text-emerald-100">{s.name}</span>
                <span className="shrink-0 text-[10px] text-emerald-300/60">{Math.round(s.level * 100)}%</span>
              </div>
              <div className="mt-1.5 h-1 overflow-hidden rounded bg-emerald-950/60">
                <div className="h-full rounded bg-emerald-400/70" style={{ width: `${s.level * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-7 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
          <ProjectCard project={projects[2]} accent={palette.emerald} compact />
          <ProjectCard project={projects[3]} accent={palette.teal} compact />
        </div>
      </ZoneSection>

      {/* Zone 4 — AI Nexus */}
      <ZoneSection index={3} onRef={register(3)} accent={palette.magenta} align="left">
        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-pink-300/75 sm:text-[11px]">
          {zoneContent[3].kicker}
        </p>
        <h2 className="mt-3 text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl md:text-6xl">
          {zoneContent[3].title}
        </h2>
        <p className="mt-5 max-w-xl text-[13px] leading-[1.7] text-slate-200/90 sm:text-sm md:text-[15px]">
          {zoneContent[3].body}
        </p>
        <ProjectCard project={projects[4]} accent={palette.magenta} />
        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-pink-400/25 bg-pink-400/5 px-3 py-1.5 text-[11px] text-pink-200/85 backdrop-blur-sm">
          <Sparkles className="h-3 w-3" />
          Try it now — the <span className="font-semibold">Ask AI</span> button (top right) opens NEXUS, grounded in this resume.
        </p>
      </ZoneSection>

      {/* Zone 5 — Terminal */}
      <ZoneSection index={4} onRef={register(4)} accent={palette.emerald} align="center">
        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-emerald-300/75 sm:text-[11px]">
          {zoneContent[4].kicker}
        </p>
        <h2 className="mt-3 text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl md:text-6xl">
          {zoneContent[4].title}
        </h2>
        <p className="mt-5 max-w-xl text-[13px] leading-[1.7] text-slate-200/90 sm:text-sm md:text-[15px]">
          {zoneContent[4].body}
        </p>
        <ContactTerminal />
      </ZoneSection>
    </div>
  );
}

/** Compact project card used in the DOM overlays — links to live site + code. */
function ProjectCard({
  project,
  accent,
  compact = false,
}: {
  project: (typeof projects)[number];
  accent: string;
  compact?: boolean;
}) {
  return (
    <article
      className="pointer-events-auto rounded-xl border p-4 backdrop-blur-md transition-colors hover:border-white/30"
      style={{ borderColor: `${accent}33`, background: `${accent}0d` }}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-white">{project.title}</h3>
        {project.metric && (
          <span className="shrink-0 text-[10px] font-medium" style={{ color: accent }}>
            {project.metric.value}
          </span>
        )}
      </div>
      <p className="mt-1 text-[11px] uppercase tracking-wider" style={{ color: `${accent}cc` }}>
        {project.tagline}
      </p>
      {!compact && (
        <p className="mt-2.5 text-xs leading-relaxed text-slate-300/75">{project.description}</p>
      )}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.stack.slice(0, compact ? 3 : 5).map((t) => (
          <span
            key={t}
            className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-300/80"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3 text-[11px]">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium transition-colors hover:underline"
            style={{ color: accent }}
          >
            ↗ Live site
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 transition-colors hover:text-slate-200"
          >
            ↗ Code
          </a>
        )}
      </div>
    </article>
  );
}

function ZoneSection({
  index,
  onRef,
  accent,
  align = "left",
  children,
}: {
  index: number;
  onRef: (el: HTMLElement | null) => void;
  accent: string;
  align?: "left" | "right" | "center";
  children: React.ReactNode;
}) {
  const justify =
    align === "left"
      ? "items-start text-left"
      : align === "right"
      ? "items-end text-right ml-auto"
      : "items-center text-center";
  return (
    <section
      ref={onRef}
      data-zone={index}
      aria-label={zoneContent[index].title}
      className="pointer-events-none absolute inset-0 flex flex-col justify-center overflow-y-auto px-5 py-20 opacity-0 sm:px-10 sm:py-16 md:px-16"
      style={{ opacity: 0 }}
    >
      <div className={`flex max-w-5xl flex-col ${justify}`}>
        <div
          className="pointer-events-none absolute left-0 top-0 h-px w-full"
          style={{ background: `linear-gradient(90deg, transparent, ${accent}55, transparent)` }}
        />
        {children}
      </div>
    </section>
  );
}
