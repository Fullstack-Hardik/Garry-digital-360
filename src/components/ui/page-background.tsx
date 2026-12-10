"use client";

import * as React from "react";

export function PageBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[560px] sm:h-[640px] overflow-hidden"
    >
      <style>{`
        @keyframes pb-drift-a {
          0%, 100% { transform: translate3d(-4%, -3%, 0) scale(1); }
          50% { transform: translate3d(5%, 4%, 0) scale(1.06); }
        }
        @keyframes pb-drift-b {
          0%, 100% { transform: translate3d(4%, -2%, 0) scale(1.03); }
          50% { transform: translate3d(-5%, 5%, 0) scale(0.97); }
        }
        @keyframes pb-drift-c {
          0%, 100% { transform: translate3d(0%, 2%, 0) scale(1); }
          50% { transform: translate3d(-3%, -4%, 0) scale(1.05); }
        }
      `}</style>

      {/* Soft violet-indigo aura */}
      <div
        className="absolute -top-24 -left-16 h-[340px] w-[80vw] sm:h-[420px] sm:w-[55vw] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(99, 102, 241, 0.34) 0%, rgba(168, 85, 247, 0.16) 50%, transparent 75%)",
          animation: "pb-drift-a 14s ease-in-out infinite",
        }}
      />

      {/* Soft mint-cyan aura */}
      <div
        className="absolute -top-28 left-[12%] h-[320px] w-[76vw] sm:h-[400px] sm:w-[50vw] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(74, 222, 128, 0.28) 0%, rgba(56, 189, 248, 0.22) 50%, transparent 76%)",
          animation: "pb-drift-b 16s ease-in-out infinite",
        }}
      />

      {/* Soft sky-blue right aura */}
      <div
        className="absolute -top-20 -right-16 h-[330px] w-[78vw] sm:h-[410px] sm:w-[52vw] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(59, 130, 246, 0.30) 0%, rgba(129, 140, 248, 0.18) 50%, transparent 75%)",
          animation: "pb-drift-c 18s ease-in-out infinite",
        }}
      />

      {/* Smooth fade to white at the bottom */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-white" />
    </div>
  );
}

export default PageBackground;
