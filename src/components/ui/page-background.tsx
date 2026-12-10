"use client";

import * as React from "react";

export function PageBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ transform: "translateZ(0)" }}
    >
      <style>{`
        @keyframes pb-drift-a {
          0%, 100% { transform: translate3d(-4%, -3%, 0) scale(1); }
          50% { transform: translate3d(5%, 5%, 0) scale(1.07); }
        }
        @keyframes pb-drift-b {
          0%, 100% { transform: translate3d(4%, -2%, 0) scale(1.03); }
          50% { transform: translate3d(-5%, 6%, 0) scale(0.97); }
        }
        @keyframes pb-drift-c {
          0%, 100% { transform: translate3d(0%, 3%, 0) scale(1); }
          50% { transform: translate3d(-4%, -4%, 0) scale(1.06); }
        }
      `}</style>

      {/* Top-left violet-indigo aura */}
      <div
        className="absolute -top-24 -left-20 h-[440px] w-[88vw] sm:h-[520px] sm:w-[58vw] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(99, 102, 241, 0.42) 0%, rgba(168, 85, 247, 0.22) 52%, transparent 76%)",
          animation: "pb-drift-a 14s ease-in-out infinite",
        }}
      />

      {/* Top-center mint-cyan aura */}
      <div
        className="absolute -top-20 left-[10%] h-[420px] w-[85vw] sm:h-[500px] sm:w-[54vw] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(74, 222, 128, 0.34) 0%, rgba(56, 189, 248, 0.28) 52%, transparent 76%)",
          animation: "pb-drift-b 16s ease-in-out infinite",
        }}
      />

      {/* Mid-right sky-blue & soft rose aura extending down the page */}
      <div
        className="absolute top-[18%] -right-20 h-[480px] w-[88vw] sm:h-[560px] sm:w-[55vw] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(59, 130, 246, 0.36) 0%, rgba(236, 72, 153, 0.18) 52%, transparent 76%)",
          animation: "pb-drift-c 18s ease-in-out infinite",
        }}
      />

      {/* Lower ambient pastel wash so the background stays cohesive to the end */}
      <div
        className="absolute bottom-[-10%] left-[8%] h-[420px] w-[85vw] sm:h-[480px] sm:w-[60vw] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(129, 140, 248, 0.24) 0%, rgba(56, 189, 248, 0.18) 52%, transparent 76%)",
          animation: "pb-drift-a 20s ease-in-out infinite reverse",
        }}
      />
    </div>
  );
}

export default PageBackground;
