"use client";

import { useZoneFrame, zoneAnchor } from "../three/useZone";
import { ZoneBackdrop } from "../three/ZoneBackdrop";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { palette } from "@/lib/scene-config";
import { certifications } from "@/lib/portfolio-data";
import { usePortfolio } from "@/lib/scroll-store";

/**
 * Zone 1 — Genesis.
 * A dark void where glowing particles assemble into a futuristic digital
 * monolith, surrounded by three orbiting certification rings (FreeCodeCamp).
 */
export function GenesisZone() {
  const groupRef = useRef<THREE.Group>(null);
  const monolithRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const quality = usePortfolio((s) => s.quality);

  // Particle field: starts on a shell, converges toward the monolith as the
  // user scrolls into the zone. Count scales with device tier for mobile perf.
  const COUNT = quality === "high" ? 900 : quality === "medium" ? 500 : 280;
  const { positions, basePos, targetPos } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const basePos = new Float32Array(COUNT * 3);
    const targetPos = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 4 + Math.random() * 5;
      basePos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      basePos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.8;
      basePos[i * 3 + 2] = r * Math.cos(phi);

      // target: scattered on/near the monolith surface
      const onFace = Math.random();
      const tx = (Math.random() - 0.5) * 1.2;
      const ty = (Math.random() - 0.5) * 7;
      const tz = (Math.random() - 0.5) * 0.4;
      targetPos[i * 3] = onFace < 0.5 ? tx : (Math.random() > 0.5 ? 0.7 : -0.7);
      targetPos[i * 3 + 1] = ty;
      targetPos[i * 3 + 2] = tz;
    }
    return { positions, basePos, targetPos };
  }, []);

  useZoneFrame(0, ({ local, fade, elapsed }) => {
    const grp = groupRef.current;
    if (grp) {
      grp.visible = fade > 0.01;
      const m = matRef.current;
      if (m) m.emissiveIntensity = 0.25 + fade * 1.1 + local * 0.8;
    }
    if (monolithRef.current) {
      monolithRef.current.rotation.y = elapsed * 0.08;
      monolithRef.current.rotation.z = Math.sin(elapsed * 0.1) * 0.02;
    }
    if (wireRef.current) {
      (wireRef.current.material as THREE.LineBasicMaterial).opacity = 0.25 + fade * 0.6;
    }
    // converge particles
    if (pointsRef.current) {
      const geo = pointsRef.current.geometry;
      const attr = geo.getAttribute("position") as
        | THREE.BufferAttribute
        | undefined;
      if (attr && attr.array) {
        const arr = attr.array as Float32Array;
        const t = THREE.MathUtils.clamp(local * 1.4, 0, 1);
        const ease = t * t * (3 - 2 * t);
        for (let i = 0; i < COUNT; i++) {
          const i3 = i * 3;
          // gentle orbit
          const ang = elapsed * 0.15 + i * 0.013;
          const cos = Math.cos(ang), sin = Math.sin(ang);
          const bx = basePos[i3], by = basePos[i3 + 1], bz = basePos[i3 + 2];
          const orbX = bx * cos - bz * sin;
          const orbZ = bx * sin + bz * cos;
          arr[i3] = THREE.MathUtils.lerp(orbX, targetPos[i3], ease);
          arr[i3 + 1] = THREE.MathUtils.lerp(by, targetPos[i3 + 1], ease);
          arr[i3 + 2] = THREE.MathUtils.lerp(orbZ, targetPos[i3 + 2], ease);
        }
        attr.needsUpdate = true;
      }
      (pointsRef.current.material as THREE.PointsMaterial).opacity = fade;
    }
  });

  return (
    <group ref={groupRef} position={zoneAnchor(0)}>
      {/* Generative ambient backdrop (AI-generated nebula texture) */}
      <ZoneBackdrop zoneIndex={0} texturePath="/textures/genesis.png" size={[40, 22]} position={[0, 0, -8]} opacity={0.35} />
      {/* Monolith core */}
      <mesh ref={monolithRef}>
        <boxGeometry args={[1.2, 7, 0.4]} />
        <meshStandardMaterial
          ref={matRef}
          color={palette.cyan}
          emissive={palette.cyan}
          emissiveIntensity={0.4}
          metalness={0.6}
          roughness={0.2}
          transparent
          opacity={0.85}
        />
      </mesh>
      {/* Monolith wireframe glow */}
      <lineSegments ref={wireRef}>
        <edgesGeometry args={[new THREE.BoxGeometry(1.25, 7.1, 0.45)]} />
        <lineBasicMaterial color={palette.white} transparent opacity={0.5} />
      </lineSegments>

      {/* Converging particles */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={palette.teal}
          size={0.06}
          sizeAttenuation
          transparent
          opacity={0.8}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Orbiting certification rings */}
      {certifications.map((c, i) => (
        <CertRing key={c.name} index={i} count={certifications.length} label={c.name} />
      ))}

      {/* ground glow plate */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4.2, 0]}>
        <circleGeometry args={[6, 64]} />
        <meshBasicMaterial color={palette.cyan} transparent opacity={0.05} />
      </mesh>
    </group>
  );
}

function CertRing({ index, count, label }: { index: number; count: number; label: string }) {
  const ref = useRef<THREE.Mesh>(null);
  const colors = [palette.cyan, palette.emerald, palette.amber];
  useZoneFrame(0, ({ elapsed, fade }) => {
    if (ref.current) {
      ref.current.rotation.z = elapsed * (0.2 + index * 0.05) + (index * Math.PI) / count;
      ref.current.rotation.x = Math.sin(elapsed * 0.3 + index) * 0.15;
      const m = ref.current.material as THREE.MeshBasicMaterial;
      m.opacity = (0.3 + fade * 0.5) * (0.6 + 0.4 * Math.sin(elapsed * 1.5 + index));
    }
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2.4, 0, (index * Math.PI * 2) / count]}>
      <torusGeometry args={[2.6 + index * 0.7, 0.018, 12, 120]} />
      <meshBasicMaterial color={colors[index % colors.length]} transparent opacity={0.5} />
    </mesh>
  );
}
