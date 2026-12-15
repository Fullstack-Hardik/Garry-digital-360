import type { Metadata } from "next";
import * as React from "react";
import Navbar from "@/components/navbar";
import DitherWave from "@/components/ui/dither-wave";
import MeadowRiseFooter from "@/components/ui/meadow-rise-footer";
import { Tours360Client } from "@/components/360/tours-360-client";

export const metadata: Metadata = {
  alternates: { canonical: "/360deg" },
  title: "360° Virtual Tours & 3D Models | Garry Digital 360",
  description:
    "Explore interactive 360° virtual tours, Google Street View walkthroughs, and 3D rotatable product models by Garry Digital 360.",
};

export default function Page360Deg() {
  return (
    <div className="relative min-h-screen bg-[#040714] text-white overflow-x-hidden">
      {/* FULL-SCREEN RETRO DITHER WAVE BACKGROUND */}
      <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none">
        <DitherWave
          colors={["#040714", "#1d4ed8", "#38bdf8"]}
          pixelSize={3}
          speed={0.75}
          waveScale={1.35}
          mouseInteraction={true}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#040714]/45 via-transparent to-[#040714]/75" />
      </div>

      {/* FOREGROUND CONTENT */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Tours360Client />
        </main>
        <div id="contact" className="w-full">
          <MeadowRiseFooter
            name="Garry Digital 360"
            heading="Transform your space with *8K 360° virtual tours* today."
            subheading="Custom websites, scalable software, 8K 360° virtual tours, technical SEO, and high-converting video & ad campaigns."
            cta={{ label: "Book 360° Shoot", href: "/contact#contact-form" }}
            tagline="Garry Digital 360 — Accelerating brands through high-impact software and spatial media."
            placeholder="Enter your email"
            socialTitle="Connect"
            preset="golden"
          />
        </div>
      </div>
    </div>
  );
}
