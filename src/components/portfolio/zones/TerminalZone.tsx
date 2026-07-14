"use client";

import { useZoneFrame, zoneAnchor } from "../three/useZone";
import { ZoneBackdrop } from "../three/ZoneBackdrop";
import { useRef } from "react";
import * as THREE from "three";
import { palette } from "@/lib/scene-config";

/**
 * Zone 5 — The Terminal.
 * A sleek, minimalist physical desk with a glowing terminal screen. The screen
 * shows a blinking prompt; contact actions live in the DOM overlay above.
 */
export function TerminalZone() {
  const groupRef = useRef<THREE.Group>(null);
  const screenRef = useRef<THREE.Mesh>(null);
  const cursorRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useZoneFrame(4, ({ fade, elapsed }) => {
    if (groupRef.current) groupRef.current.visible = fade > 0.01;
    if (screenRef.current) {
      const m = screenRef.current.material as THREE.MeshStandardMaterial;
      // calmer glow so the screen supports the form rather than competing
      m.emissiveIntensity = 0.35 + fade * 0.7 + Math.sin(elapsed * 3) * 0.04;
    }
    if (glowRef.current) {
      const m = glowRef.current.material as THREE.MeshBasicMaterial;
      m.opacity = fade * (0.09 + Math.sin(elapsed * 2) * 0.03);
    }
    if (cursorRef.current) {
      cursorRef.current.visible = Math.sin(elapsed * 4) > 0;
    }
  });

  return (
    <group ref={groupRef} position={zoneAnchor(4)}>
      {/* Generative ambient backdrop (AI-generated terminal-desk texture) */}
      <ZoneBackdrop zoneIndex={4} texturePath="/textures/terminal.png" size={[36, 20]} position={[0, 0, -9]} opacity={0.4} />
      {/* desk surface */}
      <mesh position={[0, -1.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[9, 5, 0.2]} />
        <meshStandardMaterial color="#0a0d12" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, -1.45, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8.6, 4.6]} />
        <meshBasicMaterial color={palette.emerald} transparent opacity={0.04} />
      </mesh>

      {/* terminal monitor frame */}
      <mesh position={[0, 0.1, -0.1]}>
        <boxGeometry args={[5.4, 3, 0.18]} />
        <meshStandardMaterial color="#05070a" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* terminal screen */}
      <mesh ref={screenRef} position={[0, 0.1, -0.005]}>
        <planeGeometry args={[5, 2.7]} />
        <meshStandardMaterial color="#02160f" emissive={palette.emerald} emissiveIntensity={1} />
      </mesh>
      {/* screen glow halo */}
      <mesh ref={glowRef} position={[0, 0.1, 0.02]}>
        <planeGeometry args={[7.5, 4.6]} />
        <meshBasicMaterial color={palette.emerald} transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* terminal text lines — emissive bars (font-free, no network fetch) */}
      {[-0.55, -1.0, -1.45, -1.9].map((y, i) => (
        <mesh key={i} position={[-1.6 + (i === 0 ? 1.1 : 0), y + 0.6, 0.02]}>
          <planeGeometry args={[i === 0 ? 1.2 : 2.4 - i * 0.25, 0.12]} />
          <meshBasicMaterial color={palette.emerald} transparent opacity={0.85 - i * 0.12} />
        </mesh>
      ))}
      {/* prompt chevrons */}
      {[-0.55, -1.45].map((y, i) => (
        <mesh key={`c${i}`} position={[-2.25, y + 0.6, 0.02]}>
          <planeGeometry args={[0.12, 0.12]} />
          <meshBasicMaterial color={palette.amber} />
        </mesh>
      ))}
      {/* blinking cursor */}
      <mesh ref={cursorRef} position={[1.2, -1.9 + 0.6, 0.03]}>
        <planeGeometry args={[0.12, 0.22]} />
        <meshBasicMaterial color={palette.emerald} />
      </mesh>

      {/* monitor stand */}
      <mesh position={[0, -0.9, 0]}>
        <boxGeometry args={[0.5, 1, 0.5]} />
        <meshStandardMaterial color="#0a0d12" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, -1.3, 0]}>
        <boxGeometry args={[1.6, 0.1, 0.8]} />
        <meshStandardMaterial color="#0a0d12" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* ambient floor grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.51, 0]}>
        <planeGeometry args={[40, 40, 30, 30]} />
        <meshBasicMaterial color={palette.emerald} wireframe transparent opacity={0.06} />
      </mesh>
    </group>
  );
}
