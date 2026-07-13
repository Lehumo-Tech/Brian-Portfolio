"use client";

import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";
import { usePortfolio } from "@/lib/scroll-store";
import { scrollState } from "@/lib/scroll-store";
import { palette, zoneFade } from "@/lib/scene-config";

type HotspotProps = {
  id: string;
  position: [number, number, number];
  label: string;
  color?: string;
  zoneIndex: number;
};

/**
 * A clickable, keyboard-focusable 3D hotspot (FR2: interactive hotspots via
 * raycasting). Renders a pulsing ring + core in 3D space and an HTML pill label
 * that doubles as the accessible control (Enter/Space opens the modal).
 *
 * The 3D meshes are hidden by the parent zone group when inactive; the HTML
 * label is gated here on the zone's fade so it never leaks into other zones.
 */
export function Hotspot({ id, position, label, color = palette.amber, zoneIndex }: HotspotProps) {
  const ringRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [labelVisible, setLabelVisible] = useState(false);
  const setActiveHotspot = usePortfolio((s) => s.setActiveHotspot);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ringRef.current) {
      const s = 1 + Math.sin(t * 2.2) * 0.18;
      ringRef.current.scale.setScalar(s);
      (ringRef.current.material as THREE.MeshBasicMaterial).opacity =
        0.5 + Math.sin(t * 2.2) * 0.25;
    }
    if (coreRef.current) {
      coreRef.current.scale.setScalar(hovered ? 1.5 : 1);
    }
    // gate the HTML label on the zone's presence (avoids cross-zone leaking)
    const shouldShow = zoneFade(scrollState.smooth, zoneIndex) > 0.15;
    if (shouldShow !== labelVisible) setLabelVisible(shouldShow);
  });

  const open = () => setActiveHotspot(id);

  return (
    <group position={position}>
      {/* hit area */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          open();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        <sphereGeometry args={[0.7, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* pulsing ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.34, 0.42, 48]} />
        <meshBasicMaterial color={color} transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      {/* core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.14, 24, 24]} />
        <meshBasicMaterial color={color} />
      </mesh>

      {/* accessible HTML label — only when its zone is present */}
      {labelVisible && (
        <Html
          center
          distanceFactor={14}
          position={[0, 0.95, 0]}
          zIndexRange={[20, 0]}
          occlude={false}
        >
          <button
            type="button"
            onClick={open}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
            aria-label={`Open details: ${label}`}
            className="pointer-events-auto select-none whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] backdrop-blur-sm transition-all"
            style={{
              color,
              borderColor: `${color}66`,
              background: `${color}14`,
              boxShadow: hovered ? `0 0 18px ${color}88` : "none",
              transform: hovered ? "scale(1.06)" : "scale(1)",
            }}
          >
            {label}
          </button>
        </Html>
      )}
    </group>
  );
}
