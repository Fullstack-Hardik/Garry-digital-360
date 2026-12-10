"use client";

import * as React from "react";

/**
 * Pure GPU-composited animated pastel rainbow aurora background.
 * Works identically across all mobile (iOS/Android) and desktop browsers
 * without WebGL2 context loss or white-screen glitches.
 */
export function HeroAuroraBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[540px] sm:h-[640px] overflow-hidden"
      style={{
        maskImage: "linear-gradient(to bottom, black 0%, black 60%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 60%, transparent 100%)",
      }}
    >
      <style>{`
        @keyframes gd-aurora-1 {
          0%, 100% { transform: translate3d(-6%, -4%, 0) scale(1); }
          50% { transform: translate3d(6%, 5%, 0) scale(1.08); }
        }
        @keyframes gd-aurora-2 {
          0%, 100% { transform: translate3d(5%, -2%, 0) scale(1.04); }
          50% { transform: translate3d(-6%, 6%, 0) scale(0.96); }
        }
        @keyframes gd-aurora-3 {
          0%, 100% { transform: translate3d(0%, 2%, 0) scale(1); }
          50% { transform: translate3d(-4%, -5%, 0) scale(1.06); }
        }
      `}</style>

      {/* Left Violet-Indigo Lobe */}
      <div
        className="absolute -top-24 -left-20 h-[360px] w-[75vw] sm:h-[440px] sm:w-[55vw] rounded-full blur-3xl opacity-55"
        style={{
          background:
            "radial-gradient(circle at center, rgba(82, 39, 255, 0.52) 0%, rgba(99, 102, 241, 0.28) 48%, transparent 75%)",
          animation: "gd-aurora-1 14s ease-in-out infinite",
        }}
      />

      {/* Center Mint-Cyan Lobe */}
      <div
        className="absolute -top-28 left-[15%] h-[340px] w-[72vw] sm:h-[420px] sm:w-[50vw] rounded-full blur-3xl opacity-50"
        style={{
          background:
            "radial-gradient(circle at center, rgba(100, 245, 130, 0.45) 0%, rgba(56, 189, 248, 0.3) 50%, transparent 76%)",
          animation: "gd-aurora-2 16s ease-in-out infinite",
        }}
      />

      {/* Right Periwinkle-Sky Lobe */}
      <div
        className="absolute -top-20 -right-16 h-[350px] w-[75vw] sm:h-[430px] sm:w-[52vw] rounded-full blur-3xl opacity-55"
        style={{
          background:
            "radial-gradient(circle at center, rgba(59, 130, 246, 0.46) 0%, rgba(168, 85, 247, 0.25) 50%, transparent 75%)",
          animation: "gd-aurora-3 18s ease-in-out infinite",
        }}
      />
    </div>
  );
}

export default HeroAuroraBg;
