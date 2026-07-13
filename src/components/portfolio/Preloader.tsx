"use client";

import { useEffect, useState } from "react";
import { usePortfolio } from "@/lib/scroll-store";
import { profile } from "@/lib/portfolio-data";
import { palette } from "@/lib/scene-config";

/**
 * FR5: custom preloader. An elegant boot sequence — portrait, name, role, and a
 * calm progress bar — while the WebGL context warms up. Designed to feel human
 * and considered, not like a hacker-terminal cliché.
 */
const BOOT_LINES = [
  "Initializing WebGL context",
  "Loading 3D scene geometry",
  "Compiling shaders",
  "Warming up the camera rig",
  "Entering the narrative",
];

export function Preloader() {
  const setPreloaderDone = usePortfolio((s) => s.setPreloaderDone);
  const setLoaded = usePortfolio((s) => s.setLoaded);
  const preloaderDone = usePortfolio((s) => s.preloaderDone);
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);

  useEffect(() => {
    let mounted = true;
    const start = performance.now();
    const DURATION = 2200;
    let raf = 0;

    const tick = (now: number) => {
      if (!mounted) return;
      const t = Math.min(1, (now - start) / DURATION);
      setProgress(t);
      setLineIdx(Math.min(BOOT_LINES.length - 1, Math.floor(t * BOOT_LINES.length)));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setLoaded(true);
        setTimeout(() => {
          setVisible(false);
          setPreloaderDone(true);
        }, 450);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      mounted = false;
      cancelAnimationFrame(raf);
    };
  }, [setLoaded, setPreloaderDone]);

  if (!visible && preloaderDone) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#04060a] transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0 }}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      {/* ambient glow */}
      <div
        className="pointer-events-none absolute h-[40vh] w-[40vh] rounded-full opacity-25 blur-3xl"
        style={{ background: palette.cyan }}
      />

      <div className="relative flex w-full max-w-sm flex-col items-center px-6">
        {/* portrait */}
        <div className="relative mb-6 h-24 w-24 overflow-hidden rounded-full ring-2 ring-cyan-400/40">
          <img
            src="/brian-profile.png"
            alt=""
            className="h-full w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{ boxShadow: "inset 0 0 30px rgba(4,6,10,0.5)" }}
          />
        </div>

        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-cyan-400/70">
          {profile.githubHandle}
        </p>
        <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-white">
          {profile.name}
        </h1>
        <p className="mt-1 text-xs text-slate-400">{profile.role}</p>

        {/* single calm status line */}
        <p className="mt-7 flex items-center gap-2 font-mono text-[11px] text-cyan-300/80">
          <span className="inline-block h-3 w-1.5 animate-pulse bg-cyan-400" />
          {BOOT_LINES[lineIdx]}
        </p>

        {/* progress */}
        <div className="mt-3 h-0.5 w-full overflow-hidden rounded bg-white/5">
          <div
            className="h-full rounded bg-gradient-to-r from-cyan-400 to-emerald-400 transition-[width] duration-150"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <p className="mt-1.5 font-mono text-[10px] text-slate-500">
          {Math.round(progress * 100)}%
        </p>
      </div>
    </div>
  );
}
