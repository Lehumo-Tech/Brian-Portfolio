"use client";

import { useFrame } from "@react-three/fiber";
import { scrollState } from "@/lib/scroll-store";
import { ZONES, localZoneProgress, zoneFade, clamp } from "@/lib/scene-config";

/**
 * Per-zone scroll visibility helpers.
 * `useZoneFrame` wires a callback that receives the zone's local progress and a
 * `fade` value (0..1) describing how present the zone is on screen — peaked at
 * the zone's scroll midpoint, easing out at the edges so things appear/disappear
 * gracefully as the camera flies through.
 */
export type ZoneFrameState = {
  /** 0..1 progress within this zone's scroll window */
  local: number;
  /** 0..1 overall presence (ramps in at zone start, peaks mid, ramps out at end) */
  fade: number;
  /** global smoothed progress 0..1 */
  global: number;
  /** elapsed seconds */
  elapsed: number;
  /** delta seconds */
  delta: number;
};

export function useZoneFrame(zoneIndex: number, cb: (s: ZoneFrameState) => void) {
  useFrame((state, delta) => {
    const g = scrollState.smooth;
    const local = localZoneProgress(g, zoneIndex);
    const fade = zoneFade(g, zoneIndex);
    cb({
      local: clamp(local, 0, 1),
      fade: clamp(fade, 0, 1),
      global: g,
      elapsed: state.clock.elapsedTime,
      delta,
    });
  });
}

/** Convenience: returns the world position to anchor a zone's content group. */
export function zoneAnchor(zoneIndex: number): [number, number, number] {
  return ZONES[zoneIndex].center;
}
