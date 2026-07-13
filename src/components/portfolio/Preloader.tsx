"use client";

import { useEffect, useState } from "react";
import { usePortfolio } from "@/lib/scroll-store";
import { skills, profile } from "@/lib/portfolio-data";
import { palette } from "@/lib/scene-config";

/**
 * FR5: custom preloader. A "boot/compile" sequence that streams Brian's skill
 * stack like a build log while the WebGL context warms up, then fades away to
 * reveal the experience.
 */
export function Preloader() {
  const setPreloaderDone = usePortfolio((s) => s.setPreloaderDone);
  const setLoaded = usePortfolio((s) => s.setLoaded);
  const preloaderDone = usePortfolio((s) => s.preloaderDone);
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [logged, setLogged] = useState<string[]>([]);

  useEffect(() => {
    let mounted = true;
    const start = performance.now();
    const DURATION = 2600;
    let raf = 0;

    const tick = (now: number) => {
      if (!mounted) return;
      const t = Math.min(1, (now - start) / DURATION);
      setProgress(t);
      const skillsToShow = Math.floor(t * skills.length);
      setLogged(skills.slice(0, skillsToShow).map((s) => s.name));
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
        className="pointer-events-none absolute h-[40vh] w-[40vh] rounded-full opacity-30 blur-3xl"
        style={{ background: palette.cyan }}
      />

      <div className="relative w-full max-w-md px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan-400/70">
          Compiling skillset
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
          {profile.name}
        </h1>
        <p className="mt-1 text-sm text-slate-400">{profile.role}</p>

        {/* boot log */}
        <div className="mt-6 h-36 overflow-hidden rounded-lg border border-cyan-400/15 bg-black/60 p-3 font-mono text-[11px] leading-relaxed text-emerald-300/90">
          {logged.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <span className="text-cyan-400/60">{"›"}</span>
              <span className="text-slate-500">[{String(i + 1).padStart(2, "0")}/{skills.length}]</span>
              <span>{s}</span>
              <span className="ml-auto text-emerald-400/70">compiled ✓</span>
            </div>
          ))}
          {progress < 1 && (
            <div className="flex items-center gap-2 text-cyan-300">
              <span className="inline-block h-3 w-2 animate-pulse bg-cyan-400" />
              <span>linking modules…</span>
            </div>
          )}
        </div>

        {/* progress */}
        <div className="mt-4 h-1 w-full overflow-hidden rounded bg-white/5">
          <div
            className="h-full rounded bg-gradient-to-r from-cyan-400 to-emerald-400 transition-[width]"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <p className="mt-2 text-right font-mono text-[10px] text-slate-500">
          {Math.round(progress * 100)}%
        </p>
      </div>
    </div>
  );
}
