"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { usePortfolio, type QualityTier } from "@/lib/scroll-store";
import { ZONES } from "@/lib/scene-config";
import { OverlayLayer } from "./OverlayLayer";
import { Navbar } from "./Navbar";
import { Preloader } from "./Preloader";
import { HotspotModal } from "./HotspotModal";
import { AssistantChat } from "./AssistantChat";
import { GsapScrollProvider } from "./GsapScrollProvider";
import { profile } from "@/lib/portfolio-data";

// R3F needs the DOM — load the canvas only on the client (ssr:false). The async
// import also gives the device-detection effect time to set the correct quality
// tier before the Canvas mounts, so DPR/bloom are right from the first frame.
const Scene = dynamic(() => import("./Scene").then((m) => m.Scene), {
  ssr: false,
  loading: () => null,
});

/** Top-level experience: 3D canvas + scroll space + DOM overlays + chrome. */
export function PortfolioExperience() {
  const setMobile = usePortfolio((s) => s.setMobile);
  const setQuality = usePortfolio((s) => s.setQuality);
  const setReducedMotion = usePortfolio((s) => s.setReducedMotion);

  // Device + capability detection → quality tier (FR4 / NFR: mobile + a11y).
  useEffect(() => {
    const nav = window.navigator as Navigator & { deviceMemory?: number };
    const isMobile = window.innerWidth < 768 || "ontouchstart" in window;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cores = nav.hardwareConcurrency ?? 4;
    const mem = nav.deviceMemory ?? 4;

    let quality: QualityTier = "high";
    if (prefersReduced) quality = "low";
    else if (isMobile) quality = mem >= 4 && cores >= 4 ? "medium" : "low";
    else if (cores < 4 || mem < 4) quality = "medium";

    setMobile(isMobile);
    setReducedMotion(prefersReduced);
    setQuality(quality);
    // Scroll progress is now driven by GSAP ScrollTrigger (see GsapScrollProvider).
  }, [setMobile, setQuality, setReducedMotion]);

  // Each zone gets ~1 viewport of scroll; the spacer creates that height.
  // On mobile we use a slightly shorter scroll so the journey feels snappier
  // (less arm-fatigue from scrolling) while still giving each zone room.
  const scrollHeight = `${ZONES.length * 100}vh`;

  return (
    <GsapScrollProvider>
    <main className="relative min-h-screen w-full bg-[#04060a] text-slate-100">
      {/* Fixed WebGL canvas (behind everything) */}
      <Scene />

      {/* Fixed DOM overlays synchronized to scroll */}
      <OverlayLayer />

      {/* Chrome */}
      <Navbar />
      <AssistantChat />
      <HotspotModal />
      <Preloader />

      {/* Scroll spacer — creates the scrollable height that GSAP ScrollTrigger
          observes to drive the 3D camera. */}
      <div aria-hidden style={{ height: scrollHeight }} />

      {/* Footer — sits at the very end of the scroll (natural bottom on overflow) */}
      <footer
        className="relative z-20 border-t border-white/10 bg-black/60 px-6 py-8 backdrop-blur-sm"
        style={{ paddingBottom: "max(2rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-2.5">
            <img
              src="/brian-profile.png"
              alt=""
              className="h-8 w-8 rounded-full object-cover ring-1 ring-cyan-400/40"
            />
            <p className="text-sm text-slate-300">
              <span className="font-semibold text-cyan-300">{profile.name}</span> — {profile.role}
            </p>
          </div>
          <p className="max-w-xl text-xs leading-relaxed text-slate-500">
            Built with React Three Fiber, TypeScript, and Prisma. {profile.availability}.
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-slate-300">GitHub · {profile.githubHandle}</a>
            <span className="text-slate-700">·</span>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-slate-300">LinkedIn</a>
            <span className="text-slate-700">·</span>
            <a href={profile.socials.email} className="transition-colors hover:text-slate-300">Email</a>
          </div>
          <p className="text-[10px] text-slate-600">
            © {new Date().getFullYear()} {profile.name}. {profile.location}.
          </p>
        </div>
      </footer>
    </main>
    </GsapScrollProvider>
  );
}
