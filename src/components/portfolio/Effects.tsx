"use client";

import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { usePortfolio } from "@/lib/scroll-store";

/**
 * Postprocessing (FR8: performance). Bloom gives the holographic glow; on low
 * tier devices we skip the composer entirely to protect framerate.
 */
export function Effects() {
  const quality = usePortfolio((s) => s.quality);
  if (quality === "low") return null;
  const intensity = quality === "high" ? 0.7 : 0.5;
  const luminanceThreshold = quality === "high" ? 0.25 : 0.4;
  return (
    <EffectComposer multisampling={quality === "high" ? 4 : 0}>
      <Bloom
        intensity={intensity}
        luminanceThreshold={luminanceThreshold}
        luminanceSmoothing={0.4}
        mipmapBlur
      />
      <Vignette eskil={false} offset={0.25} darkness={0.85} />
    </EffectComposer>
  );
}
