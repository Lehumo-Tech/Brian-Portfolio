"use client";

import { Stars } from "@react-three/drei";
import { usePortfolio } from "@/lib/scroll-store";

/**
 * Global atmosphere: deep-space fog, a starfield, and zone-spanning accent
 * lights. Lights are positioned along the Z corridor so every zone gets
 * directional key light as the camera flies through.
 */
export function Atmosphere() {
  const quality = usePortfolio((s) => s.quality);
  const starCount = quality === "high" ? 4000 : quality === "medium" ? 2200 : 1000;
  return (
    <>
      <fog attach="fog" args={["#04060a", 35, 180]} />
      <color attach="background" args={["#04060a"]} />
      <ambientLight intensity={0.35} color="#7fdfff" />

      {/* key lights spread down the corridor */}
      <pointLight position={[0, 6, 2]} intensity={120} color="#22d3ee" distance={40} />
      <pointLight position={[0, 6, -34]} intensity={90} color="#fbbf24" distance={36} />
      <pointLight position={[0, 6, -68]} intensity={90} color="#34d399" distance={36} />
      <pointLight position={[0, 6, -100]} intensity={90} color="#f472b6" distance={36} />
      <pointLight position={[0, 6, -132]} intensity={90} color="#34d399" distance={36} />

      {/* subtle rim from the side */}
      <directionalLight position={[-8, 4, -60]} intensity={0.4} color="#ffffff" />

      <Stars radius={120} depth={60} count={starCount} factor={3} saturation={0} fade speed={0.6} />
    </>
  );
}
