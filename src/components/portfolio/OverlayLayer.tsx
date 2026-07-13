"use client";

import { useEffect, useRef } from "react";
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
        <div className="grid w-full max-w-5xl grid-cols-1 items-center gap-6 sm:gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-cyan-300/80">
              {zoneContent[0].kicker}
            </p>
            <h1 className="mt-3 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-2.5 text-sm font-medium text-cyan-200/90 sm:text-base md:text-lg">
              {profile.role}
            </p>
            <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-slate-300/85 sm:text-[15px] md:text-base">
              {zoneContent[0].body}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="FreeCodeCamp certifications">
              {certifications.map((c) => (
                <li
                  key={c.name}
                  className="rounded-full border border-cyan-400/25 bg-cyan-400/5 px-3 py-1.5 text-[11px] text-cyan-100/85 backdrop-blur-sm"
                >
                  {c.name} <span className="text-cyan-300/50">· {c.hours}h</span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex items-center gap-2.5 text-cyan-200/60">
              <span className="inline-block h-8 w-px animate-pulse bg-cyan-400/50" />
              <span className="text-sm">Scroll to enter the narrative</span>
            </div>
          </div>

          {/* Portrait — the human anchor */}
          <div className="relative mx-auto w-full max-w-[200px] sm:max-w-xs md:max-w-none">
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-cyan-400/25 shadow-2xl"
              style={{ boxShadow: "0 0 60px -15px rgba(34,211,238,0.4)" }}
            >
              <img
                src="/brian-profile.png"
                alt="Portrait of Brian Mokwena"
                className="h-full w-full object-cover"
                loading="eager"
              />
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
              {/* subtle scanline / holographic tint */}
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl"
                style={{ background: "linear-gradient(180deg, transparent 60%, rgba(4,6,10,0.55) 100%)" }}
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-200/80">
                  {profile.githubHandle}
                </span>
                <span className="flex items-center gap-1.5 text-[10px] text-emerald-300/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Available Q1 2026
                </span>
              </div>
            </div>
            {/* floating accent corners */}
            <span className="pointer-events-none absolute -left-2 -top-2 h-6 w-6 border-l-2 border-t-2 border-cyan-400/60" />
            <span className="pointer-events-none absolute -bottom-2 -right-2 h-6 w-6 border-b-2 border-r-2 border-cyan-400/60" />
          </div>
        </div>
      </ZoneSection>

      {/* Zone 2 — Command Center */}
      <ZoneSection index={1} onRef={register(1)} accent={palette.amber} align="left">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-amber-300/80">
          {zoneContent[1].kicker}
        </p>
        <h2 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
          {zoneContent[1].title}
        </h2>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-300/85 sm:text-base">
          {zoneContent[1].body}
        </p>

        <div className="mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
          <ProjectCard project={projects[0]} accent={palette.amber} />
          <ProjectCard project={projects[1]} accent={palette.cyan} />
        </div>
        <p className="mt-4 text-xs text-amber-300/60">
          Tap the glowing ARRC node in the war room for full details — or open the live sites below.
        </p>
      </ZoneSection>

      {/* Zone 3 — Engine Room */}
      <ZoneSection index={2} onRef={register(2)} accent={palette.emerald} align="right">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-emerald-300/80">
          {zoneContent[2].kicker}
        </p>
        <h2 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
          {zoneContent[2].title}
        </h2>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-300/85 sm:text-base">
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
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-pink-300/80">
          {zoneContent[3].kicker}
        </p>
        <h2 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
          {zoneContent[3].title}
        </h2>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-300/85 sm:text-base">
          {zoneContent[3].body}
        </p>
        <ProjectCard project={projects[4]} accent={palette.magenta} />
        <p className="mt-5 text-sm text-pink-200/70">
          Try it now — the <span className="font-semibold">Ask AI</span> button (top right) opens NEXUS, a
          concierge grounded in this resume.
        </p>
      </ZoneSection>

      {/* Zone 5 — Terminal */}
      <ZoneSection index={4} onRef={register(4)} accent={palette.emerald} align="center">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-emerald-300/80">
          {zoneContent[4].kicker}
        </p>
        <h2 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
          {zoneContent[4].title}
        </h2>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-300/85 sm:text-base">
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
