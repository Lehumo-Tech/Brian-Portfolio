"use client";

import { useThree, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { scrollState, usePortfolio } from "@/lib/scroll-store";
import { scrollToCamera, ZONES, zoneIndexAt } from "@/lib/scene-config";

/**
 * Scroll-driven camera rig (FR1).
 * Each frame: smooth-interpolate the scroll progress, derive a camera eye +
 * look position along the zone waypoints, and lerp the actual camera toward it.
 * Smoothing happens here (independent of GSAP) so motion stays buttery even on
 * browsers where ScrollSmoother isn't available.
 */
export function CameraRig() {
  const { camera } = useThree();
  const targetEye = useRef(new THREE.Vector3(...ZONES[0].eye));
  const targetLook = useRef(new THREE.Vector3(...ZONES[0].look));
  const currentLook = useRef(new THREE.Vector3(...ZONES[0].look));
  const lastZone = useRef(0);
  const setActiveZone = usePortfolio((s) => s.setActiveZone);
  const reducedMotion = usePortfolio((s) => s.reducedMotion);

  useFrame((_, delta) => {
    // Smooth the raw scroll progress toward the target (gentler for a calmer feel).
    const smoothFactor = reducedMotion ? 0.5 : 1 - Math.pow(0.0008, delta);
    scrollState.smooth += (scrollState.progress - scrollState.smooth) * smoothFactor;
    const p = scrollState.smooth;

    const { eye, look } = scrollToCamera(p);
    targetEye.current.set(eye[0], eye[1], eye[2]);
    targetLook.current.set(look[0], look[1], look[2]);

    // Subtle handheld drift baked into the target (cinematic life; off for reduced motion).
    if (!reducedMotion) {
      const t = performance.now() * 0.00015;
      targetEye.current.x += Math.sin(t) * 0.025;
      targetEye.current.y += Math.cos(t * 0.8) * 0.015;
    }

    // Ease the actual camera toward the target (slower ease = smoother, more cinematic).
    const ease = reducedMotion ? 0.6 : 1 - Math.pow(0.0012, delta);
    camera.position.lerp(targetEye.current, ease);
    currentLook.current.lerp(targetLook.current, ease);
    camera.lookAt(currentLook.current);

    // Notify UI of zone changes (discrete, cheap).
    const zi = zoneIndexAt(p);
    if (zi !== lastZone.current) {
      lastZone.current = zi;
      setActiveZone(zi);
    }
  });

  // Camera near/far/fov are configured via the <Canvas camera={{...}}/> prop.
  return null;
}
