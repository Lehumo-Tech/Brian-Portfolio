/**
 * Shared 3D scene configuration.
 * Each zone occupies a slice of the scroll timeline (0..1) and a band of Z-depth
 * that the camera flies through. Keeping these numbers in one place makes the
 * scroll choreography easy to reason about (FR1: scroll-driven camera control).
 */

export type ZoneId = "genesis" | "command" | "engine" | "nexus" | "terminal";

export type ZoneDef = {
  id: ZoneId;
  /** Scroll progress window [start, end] in 0..1 */
  scroll: [number, number];
  /** World-space center the camera flies toward for this zone */
  center: [number, number, number];
  /** Where the camera should sit (eye) when fully inside the zone */
  eye: [number, number, number];
  /** Look-at target while inside the zone */
  look: [number, number, number];
};

export const ZONES: ZoneDef[] = [
  {
    id: "genesis",
    scroll: [0.0, 0.2],
    center: [0, 0, 0],
    eye: [0, 0.5, 11],
    look: [0, 0, 0],
  },
  {
    id: "command",
    scroll: [0.2, 0.42],
    center: [0, 0, -34],
    eye: [3, 1.5, -23],
    look: [0, 0, -34],
  },
  {
    id: "engine",
    scroll: [0.42, 0.64],
    center: [0, 0, -68],
    eye: [-3, 1, -57],
    look: [0, 0, -68],
  },
  {
    id: "nexus",
    scroll: [0.64, 0.84],
    center: [0, 0, -100],
    eye: [0, 0, -89],
    look: [0, 0, -100],
  },
  {
    id: "terminal",
    scroll: [0.84, 1.0],
    center: [0, 0, -132],
    eye: [0, 0.6, -122],
    look: [0, 0.2, -132],
  },
];

export const Z_WORLD_END = -140;

/** Map a global scroll progress (0..1) to a smooth camera eye + look position
 * by piecewise-lerping across zone waypoints. This gives a continuous fly-through
 * path without jitter (FR1). */
export function scrollToCamera(progress: number): {
  eye: [number, number, number];
  look: [number, number, number];
} {
  const p = clamp(progress, 0, 1);
  // Build a waypoint list from zone "exit" points to interpolate smoothly.
  const waypoints = ZONES.map((z) => ({ eye: z.eye, look: z.look }));
  const segCount = waypoints.length - 1;
  const scaled = p * segCount;
  const i = Math.min(Math.floor(scaled), segCount - 1);
  const t = scaled - i;
  const a = waypoints[i];
  const b = waypoints[i + 1];
  return {
    eye: [
      lerp(a.eye[0], b.eye[0], t),
      lerp(a.eye[1], b.eye[1], t),
      lerp(a.eye[2], b.eye[2], t),
    ],
    look: [
      lerp(a.look[0], b.look[0], t),
      lerp(a.look[1], b.look[1], t),
      lerp(a.look[2], b.look[2], t),
    ],
  };
}

/** Return the index of the dominant zone for a given progress (for UI highlights). */
export function zoneIndexAt(progress: number): number {
  for (let i = 0; i < ZONES.length; i++) {
    const [s, e] = ZONES[i].scroll;
    if (progress >= s && progress < e) return i;
  }
  return ZONES.length - 1;
}

/** Presence/fade of a zone at a given scroll progress (0..1).
 * Ramps in over the first 35% of the zone's window, holds, then ramps out over
 * the last 35% — EXCEPT the final zone, which holds at full presence so the
 * contact terminal stays interactive at the bottom of the scroll. */
export function zoneFade(progress: number, zoneIndex: number): number {
  const [s, e] = ZONES[zoneIndex].scroll;
  const isFirst = zoneIndex === 0;
  const isLast = zoneIndex === ZONES.length - 1;
  return clamp(
    Math.min(
      // first zone is already present on landing (no ramp-in)
      isFirst ? 1 : smoothstep(s, s + (e - s) * 0.35, progress),
      // last zone holds so the contact terminal stays interactive (no ramp-out)
      isLast ? 1 : 1 - smoothstep(e - (e - s) * 0.35, e, progress),
    ),
    0,
    1,
  );
}

/** Local progress within the active zone (0..1) — used to drive per-zone reveals. */
export function localZoneProgress(progress: number, zoneIndex: number): number {
  const [s, e] = ZONES[zoneIndex].scroll;
  return clamp((progress - s) / (e - s), 0, 1);
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (v: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, v));
export const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Cyberpunk palette — cyan/teal holographic, amber political authority,
 * emerald terminal, magenta AI. Avoids blue/indigo per design rules. */
export const palette = {
  cyan: "#22d3ee",
  teal: "#2dd4bf",
  emerald: "#34d399",
  amber: "#fbbf24",
  magenta: "#f472b6",
  violet: "#c084fc",
  white: "#e6f7ff",
} as const;
