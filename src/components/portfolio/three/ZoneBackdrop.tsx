"use client";

import { useLoader } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useZoneFrame } from "./useZone";

/**
 * A faded, AI-generated ambient texture plane placed behind each zone's 3D
 * geometry. This is the "make the experience come to life" layer — generative
 * imagery (via the Open-Generative-AI / image-generation skill) giving each
 * zone atmospheric depth that pure geometry can't.
 *
 * The plane faces the camera, sits far back in the zone, and crossfades with
 * the zone's scroll presence. A subtle parallax shift responds to scroll
 * velocity for extra life.
 */
export function ZoneBackdrop({
  zoneIndex,
  texturePath,
  size = [34, 18],
  position = [0, 0, 0],
  opacity = 0.5,
}: {
  zoneIndex: number;
  texturePath: string;
  size?: [number, number];
  position?: [number, number, number];
  opacity?: number;
}) {
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const meshRef = useRef<THREE.Mesh>(null);

  // Load the texture (deferred so a failure never blocks the scene).
  useEffect(() => {
    let cancelled = false;
    const loader = new THREE.TextureLoader();
    loader.load(
      texturePath,
      (t) => {
        if (cancelled) return;
        t.colorSpace = THREE.SRGBColorSpace;
        t.minFilter = THREE.LinearFilter;
        setTex(t);
      },
      undefined,
      (err) => console.warn("[ZoneBackdrop] texture load failed", texturePath, err),
    );
    return () => {
      cancelled = true;
    };
  }, [texturePath]);

  useZoneFrame(zoneIndex, ({ fade, elapsed }) => {
    if (matRef.current) {
      matRef.current.opacity = fade * opacity;
    }
    // gentle parallax drift
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(elapsed * 0.1) * 0.15;
    }
  });

  if (!tex) return null;

  return (
    <mesh ref={meshRef} position={position}>
      <planeGeometry args={size} />
      <meshBasicMaterial
        ref={matRef}
        map={tex}
        transparent
        opacity={0}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}
