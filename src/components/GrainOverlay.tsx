import React from "react";

export default function GrainOverlay() {
  return (
    <div
      className="fixed inset-[-100%] z-[9999] pointer-events-none bg-grain opacity-[0.04] sm:opacity-[0.05] animate-noise mix-blend-overlay"
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    />
  );
}
