"use client";

import { create } from "zustand";

/**
 * High-frequency scroll progress lives in a mutable ref (read every frame by
 * the R3F camera rig WITHOUT triggering React re-renders). Discrete UI state
 * (active zone, load state, device tier) lives in Zustand and only updates on
 * meaningful changes — keeping the 60fps loop render-free.
 */

export type QualityTier = "high" | "medium" | "low";

export type PortfolioState = {
  // --- discrete UI state ---
  activeZoneIndex: number;
  isLoaded: boolean;
  isMobile: boolean;
  quality: QualityTier;
  reducedMotion: boolean;
  preloaderDone: boolean;
  activeHotspot: string | null;
  assistantOpen: boolean;

  setActiveZone: (i: number) => void;
  setLoaded: (v: boolean) => void;
  setMobile: (v: boolean) => void;
  setQuality: (q: QualityTier) => void;
  setReducedMotion: (v: boolean) => void;
  setPreloaderDone: (v: boolean) => void;
  setActiveHotspot: (id: string | null) => void;
  setAssistantOpen: (v: boolean) => void;
};

export const usePortfolio = create<PortfolioState>((set) => ({
  activeZoneIndex: 0,
  isLoaded: false,
  isMobile: false,
  quality: "high",
  reducedMotion: false,
  preloaderDone: false,
  activeHotspot: null,
  assistantOpen: false,
  setActiveZone: (i) => set({ activeZoneIndex: i }),
  setLoaded: (v) => set({ isLoaded: v }),
  setMobile: (v) => set({ isMobile: v }),
  setQuality: (q) => set({ quality: q }),
  setReducedMotion: (v) => set({ reducedMotion: v }),
  setPreloaderDone: (v) => set({ preloaderDone: v }),
  setActiveHotspot: (id) => set({ activeHotspot: id }),
  setAssistantOpen: (v) => set({ assistantOpen: v }),
}));

/**
 * Mutable, render-free scroll progress. Now driven by GSAP ScrollTrigger
 * (see GsapScrollProvider) for optimum, momentum-aware scrubbing — read every
 * animation frame by the camera rig and zone animations.
 */
export const scrollState = {
  /** raw scroll progress 0..1 (GSAP-smoothed via ScrollTrigger scrub) */
  progress: 0,
  /** secondary cinematic lerp (lerped toward `progress` each frame by CameraRig) */
  smooth: 0,
  /** velocity for parallax effects (from GSAP getVelocity) */
  velocity: 0,
};

/**
 * Legacy fallback scroll listener — only used if GSAP ScrollTrigger is not
 * available. Kept so the experience degrades gracefully. Returns a cleanup fn.
 */
export function attachScrollListener(getScrollLength: () => number) {
  const onScroll = () => {
    const max = getScrollLength();
    const y = window.scrollY || 0;
    const prev = scrollState.progress;
    scrollState.progress = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
    scrollState.velocity = scrollState.progress - prev;
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  };
}
