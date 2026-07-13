"use client";

import { useZoneFrame, zoneAnchor } from "../three/useZone";
import { Hotspot } from "../three/Hotspot";
import { ZoneBackdrop } from "../three/ZoneBackdrop";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { palette } from "@/lib/scene-config";

/**
 * Zone 4 — AI Nexus.
 * A fluid neural network: nodes drift on sine waves, synapses pulse with
 * traveling light, and the whole lattice breathes — representing the Lovable AI
 * + Qwen 3.7 orchestration workflow.
 */
export function AINexusZone() {
  const groupRef = useRef<THREE.Group>(null);
  const nodeRef = useRef<THREE.Points>(null);
  const lineRef = useRef<THREE.LineSegments>(null);
  const pulseRef = useRef<THREE.Points>(null);

  const NODE_COUNT = 60;
  const { basePositions, pairs, linkCount } = useMemo(() => {
    const basePositions = new Float32Array(NODE_COUNT * 3);
    for (let i = 0; i < NODE_COUNT; i++) {
      basePositions[i * 3] = (Math.random() - 0.5) * 10;
      basePositions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      basePositions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    // link each node to a few nearest, storing node-index pairs (not coords)
    const pairs: [number, number][] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const dists: { j: number; d: number }[] = [];
      for (let j = 0; j < NODE_COUNT; j++) {
        if (i === j) continue;
        const dx = basePositions[i * 3] - basePositions[j * 3];
        const dy = basePositions[i * 3 + 1] - basePositions[j * 3 + 1];
        const dz = basePositions[i * 3 + 2] - basePositions[j * 3 + 2];
        dists.push({ j, d: dx * dx + dy * dy + dz * dz });
      }
      dists.sort((a, b) => a.d - b.d);
      for (let k = 0; k < 3; k++) {
        const j = dists[k].j;
        if (!pairs.some(([a, b]) => (a === i && b === j) || (a === j && b === i))) {
          pairs.push([i, j]);
        }
      }
    }
    return { basePositions, pairs, linkCount: pairs.length * 2 };
  }, []);

  // mutable per-frame buffers
  const nodePositions = useRef(new Float32Array(basePositions));
  const linePositions = useRef(new Float32Array(pairs.length * 6));
  const pulsePositions = useRef(new Float32Array(pairs.length * 3));

  useZoneFrame(3, ({ fade, elapsed }) => {
    if (groupRef.current) groupRef.current.visible = fade > 0.01;

    // 1) drift nodes on a fluid sine field
    const np = nodePositions.current;
    for (let i = 0; i < NODE_COUNT; i++) {
      const i3 = i * 3;
      np[i3] = basePositions[i3] + Math.sin(elapsed * 0.6 + i) * 0.5;
      np[i3 + 1] = basePositions[i3 + 1] + Math.cos(elapsed * 0.5 + i * 1.3) * 0.4;
      np[i3 + 2] = basePositions[i3 + 2] + Math.sin(elapsed * 0.4 + i * 0.7) * 0.5;
    }
    if (nodeRef.current) {
      const attr = nodeRef.current.geometry.getAttribute("position") as
        | THREE.BufferAttribute
        | undefined;
      if (attr && attr.array) {
        (attr.array as Float32Array).set(np);
        attr.needsUpdate = true;
      }
      (nodeRef.current.material as THREE.PointsMaterial).opacity = fade * 0.95;
    }

    // 2) rebuild synapse line endpoints from drifted node positions
    const lp = linePositions.current;
    for (let l = 0; l < pairs.length; l++) {
      const [i, j] = pairs[l];
      lp[l * 6] = np[i * 3];
      lp[l * 6 + 1] = np[i * 3 + 1];
      lp[l * 6 + 2] = np[i * 3 + 2];
      lp[l * 6 + 3] = np[j * 3];
      lp[l * 6 + 4] = np[j * 3 + 1];
      lp[l * 6 + 5] = np[j * 3 + 2];
    }
    if (lineRef.current) {
      const attr = lineRef.current.geometry.getAttribute("position") as
        | THREE.BufferAttribute
        | undefined;
      if (attr && attr.array) {
        (attr.array as Float32Array).set(lp);
        attr.needsUpdate = true;
      }
      (lineRef.current.material as THREE.LineBasicMaterial).opacity = fade * 0.35;
    }

    // 3) pulses travel along each synapse
    if (pulseRef.current) {
      const attr = pulseRef.current.geometry.getAttribute("position") as
        | THREE.BufferAttribute
        | undefined;
      if (attr && attr.array) {
        const arr = attr.array as Float32Array;
        for (let l = 0; l < pairs.length; l++) {
          const t = (elapsed * 0.5 + l * 0.07) % 1;
          const ai = l * 6;
          const bi = l * 6 + 3;
          arr[l * 3] = THREE.MathUtils.lerp(lp[ai], lp[bi], t);
          arr[l * 3 + 1] = THREE.MathUtils.lerp(lp[ai + 1], lp[bi + 1], t);
          arr[l * 3 + 2] = THREE.MathUtils.lerp(lp[ai + 2], lp[bi + 2], t);
        }
        attr.needsUpdate = true;
      }
      (pulseRef.current.material as THREE.PointsMaterial).opacity = fade * 0.9;
    }
  });

  return (
    <group ref={groupRef} position={zoneAnchor(3)}>
      {/* Generative ambient backdrop (AI-generated neural-network texture) */}
      <ZoneBackdrop zoneIndex={3} texturePath="/textures/nexus.png" size={[36, 20]} position={[0, 0, -9]} opacity={0.45} />
      <points ref={nodeRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions.current, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={palette.magenta}
          size={0.14}
          sizeAttenuation
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <lineSegments ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions.current, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={palette.violet} transparent opacity={0.35} />
      </lineSegments>

      <points ref={pulseRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pulsePositions.current, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={palette.cyan}
          size={0.1}
          sizeAttenuation
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <Hotspot id="ai-political" position={[0, 0, 0]} label="AI Workflow" color={palette.magenta} zoneIndex={3} />
    </group>
  );
}
