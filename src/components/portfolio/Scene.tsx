"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { CameraRig } from "./CameraRig";
import { Atmosphere } from "./Atmosphere";
import { Effects } from "./Effects";
import { GenesisZone } from "./zones/GenesisZone";
import { CommandCenterZone } from "./zones/CommandCenterZone";
import { EngineRoomZone } from "./zones/EngineRoomZone";
import { AINexusZone } from "./zones/AINexusZone";
import { TerminalZone } from "./zones/TerminalZone";
import { usePortfolio } from "@/lib/scroll-store";

/**
 * The fixed, full-viewport WebGL canvas that renders the entire 3D scroll
 * narrative. Sits behind the DOM overlays. DPR + perf flags scale with the
 * detected device tier (FR4 / NFR: mobile responsiveness).
 */
export function Scene() {
  const quality = usePortfolio((s) => s.quality);
  const dpr: [number, number] =
    quality === "high" ? [1, 2] : quality === "medium" ? [1, 1.5] : [1, 1];

  return (
    <Canvas
      dpr={dpr}
      gl={{
        antialias: quality !== "low",
        alpha: false,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
      }}
      camera={{ position: [0, 0.5, 11], fov: 55, near: 0.1, far: 400 }}
      onCreated={({ gl }) => {
        gl.setClearColor("#04060a", 1);
      }}
      style={{ position: "fixed", inset: 0, width: "100vw", height: "100vh", display: "block" }}
    >
      <Suspense fallback={null}>
        <Atmosphere />
        <CameraRig />
        {/* Each zone is isolated in its own Suspense so a suspending asset
            (e.g. a drei loader) never blanks the entire scene. */}
        <Suspense fallback={null}>
          <GenesisZone />
        </Suspense>
        <Suspense fallback={null}>
          <CommandCenterZone />
        </Suspense>
        <Suspense fallback={null}>
          <EngineRoomZone />
        </Suspense>
        <Suspense fallback={null}>
          <AINexusZone />
        </Suspense>
        <Suspense fallback={null}>
          <TerminalZone />
        </Suspense>
        <Effects />
      </Suspense>
    </Canvas>
  );
}
