"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollState, usePortfolio } from "@/lib/scroll-store";

/**
 * GSAP ScrollTrigger provider — the optimum scroll choreography for the 3D
 * narrative (PRD FR1). Registers ScrollTrigger once, then creates a single
 * trigger spanning the full scroll height whose `self.progress` (already
 * smoothed by GSAP) feeds `scrollState.progress` every frame.
 *
 * This replaces the raw window-scroll listener with GSAP-grade scrubbing,
 * giving buttery, momentum-aware progress that the CameraRig reads. We keep
 * `scrollState.smooth` as a secondary lerp inside the rig for the cinematic
 * trailing effect, but the source-of-truth progress is now GSAP-driven.
 *
 * Mobile: GSAP handles touch scrolling natively (no hijacking), so iOS
 * momentum scroll stays intact while the 3D camera still flies smoothly.
 */
export function GsapScrollProvider({ children }: { children: React.ReactNode }) {
  const reducedMotion = usePortfolio((s) => s.reducedMotion);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // A trigger that spans the entire document. `self.progress` is 0..1 across
    // the full scroll range — exactly what the camera rig needs.
    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: reducedMotion ? false : 0.6, // smooth scrub (instant if reduced motion)
      onUpdate: (self) => {
        scrollState.progress = self.progress;
        scrollState.velocity = self.getVelocity() * 0.0001;
      },
    });

    // Pin nothing — we let native scroll run (better for mobile). The tall
    // spacer div in PortfolioExperience provides the scroll length.

    // Refresh on resize/orientation change so the end position stays correct.
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);

    return () => {
      st.kill();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
