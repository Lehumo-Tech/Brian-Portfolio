"use client";

import { useZoneFrame, zoneAnchor } from "../three/useZone";
import { Hotspot } from "../three/Hotspot";
import { ZoneBackdrop } from "../three/ZoneBackdrop";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { palette } from "@/lib/scene-config";

/**
 * Zone 2 — Political Command Center.
 * A holographic "war room": a radar-style grid table, rotating holographic
 * rings, and a secure network of data nodes connected by pulsing links —
 * representing the ARRC real-time coordination platform.
 */
export function CommandCenterZone() {
  const groupRef = useRef<THREE.Group>(null);
  const tableRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const emblemRef = useRef<THREE.Mesh>(null);

  // Build a secure network of nodes + links.
  const { nodes, linePositions, lineCount } = useMemo(() => {
    const N = 26;
    const nodes: [number, number, number][] = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2 + Math.random() * 0.4;
      const r = 2.2 + Math.random() * 3.2;
      const y = (Math.random() - 0.5) * 2.6;
      nodes.push([Math.cos(a) * r, y, Math.sin(a) * r - 34]);
    }
    // connect each node to 2 nearest
    const segs: number[] = [];
    for (let i = 0; i < N; i++) {
      const dists: { j: number; d: number }[] = [];
      for (let j = 0; j < N; j++) {
        if (i === j) continue;
        const dx = nodes[i][0] - nodes[j][0];
        const dy = nodes[i][1] - nodes[j][1];
        const dz = nodes[i][2] - nodes[j][2];
        dists.push({ j, d: dx * dx + dy * dy + dz * dz });
      }
      dists.sort((a, b) => a.d - b.d);
      for (let k = 0; k < 2; k++) {
        const j = dists[k].j;
        segs.push(...nodes[i], ...nodes[j]);
      }
    }
    return {
      nodes,
      linePositions: new Float32Array(segs),
      lineCount: segs.length / 3,
    };
  }, []);

  const lineRef = useRef<THREE.LineSegments>(null);
  const pulseRef = useRef<THREE.Points>(null);
  const pulsePos = useMemo(() => {
    // pulses travel along each link
    const perLink = lineCount / 2;
    const arr = new Float32Array(perLink * 3);
    return { arr, perLink };
  }, [lineCount]);

  useZoneFrame(1, ({ fade, elapsed }) => {
    if (groupRef.current) groupRef.current.visible = fade > 0.01;
    if (tableRef.current) {
      const m = tableRef.current.material as THREE.MeshBasicMaterial;
      m.opacity = fade * 0.22;
      tableRef.current.rotation.z = elapsed * 0.05;
    }
    if (ringsRef.current) {
      ringsRef.current.children.forEach((c, i) => {
        c.rotation.z = elapsed * (0.1 + i * 0.07) * (i % 2 ? -1 : 1);
      });
    }
    if (emblemRef.current) {
      emblemRef.current.rotation.y = elapsed * 0.6;
      emblemRef.current.rotation.x = elapsed * 0.3;
      const m = emblemRef.current.material as THREE.MeshStandardMaterial;
      m.emissiveIntensity = 0.6 + fade * 1.4 + Math.sin(elapsed * 2) * 0.2;
    }
    if (lineRef.current) {
      (lineRef.current.material as THREE.LineBasicMaterial).opacity = fade * 0.5;
    }
    // animate pulses along links (guard against the attribute not being
    // attached yet on the very first frame)
    if (pulseRef.current) {
      const attr = pulseRef.current.geometry.getAttribute("position") as
        | THREE.BufferAttribute
        | undefined;
      if (attr && attr.array) {
        const arr = attr.array as Float32Array;
        for (let l = 0; l < pulsePos.perLink; l++) {
          const linkIdx = l % pulsePos.perLink;
          const a = linkIdx * 6;
          const b = linkIdx * 6 + 3;
          const t = (elapsed * 0.4 + l * 0.13) % 1;
          arr[l * 3] = THREE.MathUtils.lerp(linePositions[a], linePositions[b], t);
          arr[l * 3 + 1] = THREE.MathUtils.lerp(linePositions[a + 1], linePositions[b + 1], t);
          arr[l * 3 + 2] = THREE.MathUtils.lerp(linePositions[a + 2], linePositions[b + 2], t);
        }
        attr.needsUpdate = true;
      }
      (pulseRef.current.material as THREE.PointsMaterial).opacity = fade * 0.9;
    }
  });

  return (
    <group ref={groupRef} position={zoneAnchor(1)}>
      {/* Generative ambient backdrop (AI-generated holographic war-room texture) */}
      <ZoneBackdrop zoneIndex={1} texturePath="/textures/command.png" size={[36, 20]} position={[0, 0, -9]} opacity={0.4} />
      {/* holographic radar table */}
      <mesh ref={tableRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, 0]}>
        <circleGeometry args={[6, 6]} />
        <meshBasicMaterial color={palette.amber} transparent opacity={0.18} side={THREE.DoubleSide} wireframe />
      </mesh>
      {/* concentric grid rings on the table */}
      {[1.5, 3, 4.5, 6].map((r, i) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.59, 0]}>
          <ringGeometry args={[r - 0.02, r, 64]} />
          <meshBasicMaterial color={palette.amber} transparent opacity={0.12} side={THREE.DoubleSide} />
        </mesh>
      ))}

      {/* rotating holographic rings around emblem */}
      <group ref={ringsRef}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[Math.PI / 2 + i * 0.5, 0, i]}>
            <torusGeometry args={[1.6 + i * 0.5, 0.012, 8, 100]} />
            <meshBasicMaterial color={i % 2 ? palette.cyan : palette.amber} transparent opacity={0.6} />
          </mesh>
        ))}
      </group>

      {/* central ARRC emblem */}
      <mesh ref={emblemRef} position={[0, 0, 0]}>
        <octahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial
          color={palette.amber}
          emissive={palette.amber}
          emissiveIntensity={1}
          metalness={0.7}
          roughness={0.2}
          wireframe={false}
        />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <octahedronGeometry args={[1.0, 0]} />
        <meshBasicMaterial color={palette.amber} transparent opacity={0.15} wireframe />
      </mesh>

      {/* secure network nodes */}
      {nodes.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshBasicMaterial color={i % 3 === 0 ? palette.amber : palette.cyan} />
        </mesh>
      ))}

      {/* network links */}
      <lineSegments ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={palette.cyan} transparent opacity={0.4} />
      </lineSegments>

      {/* traveling pulses along links */}
      <points ref={pulseRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pulsePos.arr, 3]} />
        </bufferGeometry>
        <pointsMaterial color={palette.amber} size={0.12} sizeAttenuation transparent opacity={0.8} blending={THREE.AdditiveBlending} depthWrite={false} />
      </points>

      {/* clickable hotspots — ARRC (center) + Infinity Legal (flank) */}
      <Hotspot id="arrc" position={[0, 1.5, 0]} label="ARRC Platform" color={palette.amber} zoneIndex={1} />
      <Hotspot id="legal" position={[3.2, 0.4, 1]} label="Infinity Legal" color={palette.cyan} zoneIndex={1} />
    </group>
  );
}
