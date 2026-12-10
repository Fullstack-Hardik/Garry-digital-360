"use client";

import * as React from "react";

export interface PlasmaBorderProps {
  children: React.ReactNode;
  borderRadius?: number;
  className?: string;
}

/**
 * Lightweight pure-CSS animated electric plasma border.
 * Never uses WebGL2 or oversized negative-offset canvases, so it is
 * 100% reliable and visible on both mobile and desktop viewports.
 */
export function PlasmaBorder({
  children,
  borderRadius = 18,
  className = "",
}: PlasmaBorderProps) {
  return (
    <div
      className={`relative p-[1.5px] ${className}`}
      style={{ borderRadius }}
    >
      <style>{`
        @keyframes gd-plasma-spin {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
      `}</style>

      {/* Clipped rotating plasma ring behind the navbar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={{ borderRadius }}
      >
        <div
          className="absolute left-1/2 top-1/2 h-[420%] w-[200%] opacity-90"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, transparent 210deg, #38bdf8 255deg, #2563eb 295deg, #7c3aed 330deg, transparent 360deg)",
            animation: "gd-plasma-spin 4.2s linear infinite",
          }}
        />
      </div>

      {/* Subtle outer plasma glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-45 blur-[4px]"
        style={{ borderRadius }}
      >
        <div
          className="absolute left-1/2 top-1/2 h-[420%] w-[200%]"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, transparent 220deg, #38bdf8 270deg, #6366f1 320deg, transparent 360deg)",
            animation: "gd-plasma-spin 4.2s linear infinite",
          }}
        />
      </div>

      {/* Foreground content always sits cleanly on top */}
      <div className="relative z-10 w-full" style={{ borderRadius: Math.max(0, borderRadius - 1.5) }}>
        {children}
      </div>
    </div>
  );
}

export default PlasmaBorder;
