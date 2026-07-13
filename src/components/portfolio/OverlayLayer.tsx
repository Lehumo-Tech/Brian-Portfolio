"use client";

import { useEffect, useRef } from "react";
import { scrollState } from "@/lib/scroll-store";
import { ZONES, zoneFade } from "@/lib/scene-config";
import { zones as zoneContent, profile, skills, certifications, projects } from "@/lib/portfolio-data";
import { palette } from "@/lib/scene-config";
import { ContactTerminal } from "./ContactTerminal";

/**
 * Fixed DOM overlay layer sitting above the WebGL canvas (FR2/SEO/a11y).
 * Each zone renders full-viewport semantic HTML (<section>/<article>/<h1>) that
 * fades in/out as the camera flies through its scroll window. Opacity is driven
 * by a single rAF loop writing to refs — zero React re-renders per frame.
 *
 * The full resume copy lives here in semantic HTML so crawlers and screen
 * readers see the complete narrative despite the 3D presentation (NFR: SEO/a11y).
 */
export function OverlayLayer() {
  const refs = useRef<(HTMLElement | null)[]>([]);

  // Register each zone section element so a single rAF loop can drive opacity.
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
        el.style.transform = `translateY(${(1 - o) * 24}px)`;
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
      {/* Zone 1 — Genesis */}
      <ZoneSection index={0} onRef={register(0)} accent={palette.cyan}>
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-cyan-300/80">
          {zoneContent[0].kicker}
        </p>
        <h1 className="mt-5 text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-4 text-lg font-medium text-cyan-200/90 sm:text-xl">
          {profile.role}
        </p>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
          {zoneContent[0].body}
        </p>
        <ul className="mt-8 flex flex-wrap gap-3" aria-label="FreeCodeCamp certifications">
          {certifications.map((c) => (
            <li
              key={c.name}
              className="rounded-lg border border-cyan-400/30 bg-cyan-400/5 px-3 py-2 text-xs text-cyan-100/90 backdrop-blur-sm"
            >
              <span className="font-semibold">{c.name}</span>
              <span className="ml-2 text-cyan-300/60">· {c.hours}h</span>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex items-center gap-2 text-cyan-200/70">
          <span className="inline-block h-8 w-px animate-pulse bg-cyan-400/50" />
          <span className="text-sm">Scroll to enter the narrative</span>
        </div>
      </ZoneSection>

      {/* Zone 2 — Command Center */}
      <ZoneSection index={1} onRef={register(1)} accent={palette.amber} align="left">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-amber-300/80">
          {zoneContent[1].kicker}
        </p>
        <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
          {zoneContent[1].title}
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
          {zoneContent[1].body}
        </p>
        <article className="mt-8 max-w-md rounded-2xl border border-amber-400/20 bg-amber-950/20 p-5 backdrop-blur-md">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-200">
            {projects[0].title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300/80">
            {projects[0].tagline}. {projects[0].description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {projects[0].stack.map((t) => (
              <span key={t} className="rounded bg-amber-400/10 px-2 py-1 text-[11px] text-amber-200/90">
                {t}
              </span>
            ))}
          </div>
          <p className="mt-4 text-xs text-amber-300/70">
            Tap the glowing ARRC node in the war room for full details.
          </p>
        </article>
      </ZoneSection>

      {/* Zone 3 — Engine Room */}
      <ZoneSection index={2} onRef={register(2)} accent={palette.emerald} align="right">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-emerald-300/80">
          {zoneContent[2].kicker}
        </p>
        <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
          {zoneContent[2].title}
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
          {zoneContent[2].body}
        </p>
        <ul className="mt-8 grid max-w-2xl grid-cols-2 gap-2 sm:grid-cols-3" aria-label="Technical skills">
          {skills.map((s) => (
            <li
              key={s.name}
              className="group rounded-lg border border-emerald-400/20 bg-emerald-950/20 px-3 py-2 backdrop-blur-sm transition-colors hover:border-emerald-400/50"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-emerald-100">{s.name}</span>
                <span className="text-[10px] text-emerald-300/60">{Math.round(s.level * 100)}%</span>
              </div>
              <div className="mt-1.5 h-1 overflow-hidden rounded bg-emerald-950/60">
                <div
                  className="h-full rounded bg-emerald-400/70"
                  style={{ width: `${s.level * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </ZoneSection>

      {/* Zone 4 — AI Nexus */}
      <ZoneSection index={3} onRef={register(3)} accent={palette.magenta} align="left">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-pink-300/80">
          {zoneContent[3].kicker}
        </p>
        <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
          {zoneContent[3].title}
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
          {zoneContent[3].body}
        </p>
        <article className="mt-8 max-w-md rounded-2xl border border-pink-400/20 bg-pink-950/20 p-5 backdrop-blur-md">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-pink-200">
            {projects[1].title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300/80">
            {projects[1].description}
          </p>
          <ul className="mt-4 space-y-1.5">
            {projects[1].highlights.slice(0, 3).map((h) => (
              <li key={h} className="flex gap-2 text-xs text-pink-100/80">
                <span className="text-pink-400">▸</span>
                {h}
              </li>
            ))}
          </ul>
        </article>
      </ZoneSection>

      {/* Zone 5 — Terminal */}
      <ZoneSection index={4} onRef={register(4)} accent={palette.emerald} align="center">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-emerald-300/80">
          {zoneContent[4].kicker}
        </p>
        <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
          {zoneContent[4].title}
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
          {zoneContent[4].body}
        </p>
        <ContactTerminal />
      </ZoneSection>
    </div>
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
      className="pointer-events-none absolute inset-0 flex flex-col justify-center px-6 sm:px-10 md:px-16 opacity-0"
      style={{ opacity: 0 }}
    >
      <div className={`flex max-w-2xl flex-col ${justify}`}>
        <div
          className="pointer-events-none absolute left-0 top-0 h-1 w-full"
          style={{ background: `linear-gradient(90deg, transparent, ${accent}66, transparent)` }}
        />
        {children}
      </div>
    </section>
  );
}
