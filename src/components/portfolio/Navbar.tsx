"use client";

import { useEffect, useState } from "react";
import { usePortfolio } from "@/lib/scroll-store";
import { scrollState } from "@/lib/scroll-store";
import { ZONES } from "@/lib/scene-config";
import { profile } from "@/lib/portfolio-data";
import { Sparkles } from "lucide-react";

const zoneLabels = ["Genesis", "Command", "Engine", "Nexus", "Terminal"];

/** Top navigation: brand, zone nav dots (scroll-to-zone), AI assistant toggle. */
export function Navbar() {
  const activeZone = usePortfolio((s) => s.activeZoneIndex);
  const setAssistantOpen = usePortfolio((s) => s.setAssistantOpen);
  const assistantOpen = usePortfolio((s) => s.assistantOpen);
  const [progress, setProgress] = useState(0);

  // progress bar — rAF, but only updates a CSS var (cheap)
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      setProgress(scrollState.smooth);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const scrollToZone = (i: number) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const [s] = ZONES[i].scroll;
    window.scrollTo({ top: s * max, behavior: "smooth" });
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30">
      <div
        className="pointer-events-auto flex items-center justify-between px-5 py-4 sm:px-8"
        style={{ paddingTop: "max(1rem, env(safe-area-inset-top))" }}
      >
        {/* brand */}
        <button
          onClick={() => scrollToZone(0)}
          className="group flex items-center gap-2.5"
          aria-label="Back to start"
        >
          <span className="relative h-8 w-8 overflow-hidden rounded-full ring-1 ring-cyan-400/40 transition group-hover:ring-cyan-400/80">
            <img src="/brian-profile.png" alt="" className="h-full w-full object-cover" />
          </span>
          <span className="hidden text-sm font-medium text-slate-200 sm:block">
            {profile.name}
          </span>
        </button>

        {/* zone nav dots */}
        <nav className="pointer-events-auto hidden items-center gap-1 rounded-full border border-white/10 bg-black/40 px-2 py-1.5 backdrop-blur-md md:flex" aria-label="Zone navigation">
          {zoneLabels.map((label, i) => (
            <button
              key={label}
              onClick={() => scrollToZone(i)}
              className="group flex items-center gap-2 rounded-full px-3 py-1 text-xs transition-colors"
              aria-label={`Go to ${label} zone`}
              aria-current={activeZone === i}
            >
              <span
                className={`h-1.5 rounded-full transition-all ${
                  activeZone === i ? "w-6 bg-cyan-300" : "w-1.5 bg-slate-500 group-hover:bg-slate-300"
                }`}
              />
              <span className={`transition-colors ${activeZone === i ? "text-cyan-200" : "text-slate-400 group-hover:text-slate-200"}`}>
                {label}
              </span>
            </button>
          ))}
        </nav>

        {/* AI assistant toggle */}
        <button
          onClick={() => setAssistantOpen(!assistantOpen)}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-pink-400/40 bg-pink-400/10 px-3.5 py-2 text-xs font-medium text-pink-200 backdrop-blur-md transition-all hover:bg-pink-400/20"
          aria-label="Toggle AI assistant"
          aria-expanded={assistantOpen}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Ask AI</span>
        </button>
      </div>

      {/* scroll progress bar */}
      <div className="h-px w-full bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-pink-400 transition-[width] duration-150"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Mobile-only compact zone indicator (bottom) — the top nav is hidden on
          small screens, so this gives mobile users a way to jump between zones.
          Hidden at the terminal zone so it never covers the contact form. */}
      <nav
        aria-hidden={activeZone === 4}
        className={`pointer-events-auto fixed inset-x-0 bottom-0 z-30 flex items-center justify-center gap-1 border-t border-white/10 bg-black/70 px-2 py-2 backdrop-blur-md transition-opacity duration-300 md:hidden ${
          activeZone === 4 ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
        aria-label="Zone navigation (mobile)"
        style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
      >
        {zoneLabels.map((label, i) => (
          <button
            key={label}
            onClick={() => scrollToZone(i)}
            className="flex flex-1 flex-col items-center gap-1 rounded-md py-1 transition-colors"
            aria-label={`Go to ${label} zone`}
            aria-current={activeZone === i}
          >
            <span
              className={`h-1 rounded-full transition-all ${
                activeZone === i ? "w-7 bg-cyan-300" : "w-4 bg-slate-600"
              }`}
            />
            <span className={`text-[9px] uppercase tracking-wider transition-colors ${activeZone === i ? "text-cyan-200" : "text-slate-500"}`}>
              {label}
            </span>
          </button>
        ))}
      </nav>
    </header>
  );
}
