"use client";

import { useZoneFrame, zoneAnchor } from "../three/useZone";
import { Hotspot } from "../three/Hotspot";
import { ZoneBackdrop } from "../three/ZoneBackdrop";
import { Html } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { palette } from "@/lib/scene-config";
import { skills } from "@/lib/portfolio-data";

/**
 * Zone 3 — Full-Stack Engine Room.
 * Cyberpunk server racks humming with glowing strips, plus floating tech-stack
 * nodes (React, Node, PostgreSQL, …) that bob and rotate. A data-stream of
 * particles flows between the racks.
 */
export function EngineRoomZone() {
  const groupRef = useRef<THREE.Group>(null);
  const flowRef = useRef<THREE.Points>(null);

  // Server racks layout — two rows flanking a central data corridor.
  const rackLayout = useMemo(() => {
    const arr: { pos: [number, number, number]; color: string; h: number }[] = [];
    const colors = [palette.cyan, palette.emerald, palette.teal, palette.amber];
    for (let i = 0; i < 8; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const depth = Math.floor(i / 2) - 1.5;
      arr.push({
        pos: [side * 3.4, -0.2, depth * 2.2],
        color: colors[i % colors.length],
        h: 4.5 + (i % 3),
      });
    }
    return arr;
  }, []);

  // Data flow particles along a corridor between racks
  const flowCount = 220;
  const flowPositions = useMemo(() => {
    const arr = new Float32Array(flowCount * 3);
    for (let i = 0; i < flowCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 1.5;
      arr[i * 3 + 1] = (Math.random() - 0.3) * 4;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);
  const flowBase = useRef(flowPositions.slice());

  // Tech-stack floating nodes (subset)
  const techNodes = useMemo(() => skills.slice(0, 6), []);

  useZoneFrame(2, ({ fade, elapsed }) => {
    if (groupRef.current) groupRef.current.visible = fade > 0.01;
    if (flowRef.current) {
      const attr = flowRef.current.geometry.getAttribute("position") as
        | THREE.BufferAttribute
        | undefined;
      if (attr && attr.array) {
        const arr = attr.array as Float32Array;
        for (let i = 0; i < flowCount; i++) {
          const i3 = i * 3;
          // flow downward through the corridor, loop
          let z = flowBase.current[i3 + 2] + elapsed * 1.5;
          z = ((z + 4) % 8) - 4;
          arr[i3] = flowBase.current[i3] + Math.sin(elapsed * 2 + i) * 0.05;
          arr[i3 + 1] = flowBase.current[i3 + 1];
          arr[i3 + 2] = z;
        }
        attr.needsUpdate = true;
      }
      (flowRef.current.material as THREE.PointsMaterial).opacity = fade * 0.8;
    }
  });

  return (
    <group ref={groupRef} position={zoneAnchor(2)}>
      {/* Generative ambient backdrop (AI-generated cyberpunk server-room texture) */}
      <ZoneBackdrop zoneIndex={2} texturePath="/textures/engine.png" size={[36, 20]} position={[0, 0, -9]} opacity={0.4} />
      {/* Server racks */}
      {rackLayout.map((r, i) => (
        <Rack key={i} {...r} delay={i * 0.3} />
      ))}

      {/* floor grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.8, 0]}>
        <planeGeometry args={[16, 16, 16, 16]} />
        <meshBasicMaterial color={palette.cyan} wireframe transparent opacity={0.15} />
      </mesh>

      {/* data flow corridor */}
      <points ref={flowRef} position={[0, 0, 0]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[flowPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color={palette.emerald} size={0.08} sizeAttenuation transparent opacity={0.7} blending={THREE.AdditiveBlending} depthWrite={false} />
      </points>

      {/* floating tech-stack nodes */}
      {techNodes.map((s, i) => (
        <TechNode key={s.name} name={s.name} index={i} total={techNodes.length} />
      ))}

      <Hotspot id="engine" position={[0, 1.2, 0]} label="Full-Stack Engine" color={palette.emerald} zoneIndex={2} />
      <Hotspot id="scoi" position={[-2.6, 0.8, 1.5]} label="SCOI Platform" color={palette.teal} zoneIndex={2} />
      <Hotspot id="cge" position={[2.6, 0.8, 1.5]} label="Carousel Growth" color={palette.cyan} zoneIndex={2} />
    </group>
  );
}

function Rack({
  pos,
  color,
  h,
  delay,
}: {
  pos: [number, number, number];
  color: string;
  h: number;
  delay: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useZoneFrame(2, ({ fade, elapsed }) => {
    if (ref.current) {
      const m = (Math.sin(elapsed * 3 + delay) + 1) * 0.5;
      ref.current.children.forEach((c) => {
        c.children.forEach((cc) => {
          const mat = (cc as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
          if (mat && mat.emissive) mat.emissiveIntensity = 0.4 + fade * (0.6 + m * 0.8);
        });
      });
    }
  });
  return (
    <group ref={ref} position={pos}>
      {/* rack body */}
      <mesh position={[0, h / 2, 0]}>
        <boxGeometry args={[1.6, h, 1]} />
        <meshStandardMaterial color="#0a0f14" metalness={0.8} roughness={0.3} emissive={color} emissiveIntensity={0.05} />
      </mesh>
      {/* glowing strips */}
      {[0, 1, 2, 3].map((s) => (
        <mesh key={s} position={[0, 0.6 + s * (h / 5), 0.51]}>
          <boxGeometry args={[1.2, 0.06, 0.02]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} />
        </mesh>
      ))}
    </group>
  );
}

function TechNode({ name, index, total }: { name: string; index: number; total: number }) {
  const ref = useRef<THREE.Group>(null);
  const [showLabel, setShowLabel] = useState(false);
  const colors = [palette.cyan, palette.emerald, palette.amber, palette.teal, palette.magenta, palette.violet];
  const color = colors[index % colors.length];
  const a = (index / total) * Math.PI * 2;
  const radius = 2.6;
  const pos: [number, number, number] = [Math.cos(a) * radius, 0.5 + (index % 2) * 0.6, Math.sin(a) * radius - 1];

  useZoneFrame(2, ({ fade, elapsed }) => {
    if (ref.current) {
      ref.current.position.y = pos[1] + Math.sin(elapsed * 1.2 + index) * 0.18;
      ref.current.rotation.y = elapsed * 0.4;
      const visible = fade > 0.05;
      ref.current.visible = visible;
    }
    const shouldShow = fade > 0.2;
    if (shouldShow !== showLabel) setShowLabel(shouldShow);
  });

  return (
    <group ref={ref} position={pos}>
      <mesh>
        <icosahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} metalness={0.6} roughness={0.2} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.46, 0]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.4} />
      </mesh>
      {showLabel && (
        <Html
          position={[0, 0.7, 0]}
          center
          distanceFactor={12}
          zIndexRange={[15, 0]}
          style={{ pointerEvents: "none" }}
        >
          <span
            className="select-none whitespace-nowrap font-mono text-[11px] font-semibold"
            style={{ color: palette.white, textShadow: `0 0 8px ${color}` }}
          >
            {name}
          </span>
        </Html>
      )}
    </group>
  );
}
