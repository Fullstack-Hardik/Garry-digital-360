import type { Metadata } from "next";
import * as React from "react";
import Navbar from "@/components/navbar";
import Aurora from "@/components/ui/Aurora";
import { FaqsClient } from "@/components/faqs/faqs-client";
import { StretchyFooter } from "@/components/ui/stretchy-footer";
import MeadowRiseFooter from "@/components/ui/meadow-rise-footer";

export const metadata: Metadata = {
  alternates: { canonical: "/faqs" },
  title: "FAQs | Garry Digital 360 — Process, Pricing, SEO & 360° Virtual Tours",
  description:
    "Frequently asked questions about Garry Digital 360: live demo workflow, Next.js website development, custom software, 360° Google Maps virtual tours, and SEO.",
};

export default function FaqsPage() {
  return (
    <div className="relative min-h-screen bg-white text-slate-900 overflow-x-hidden">
      {/* FIXED TOP AURORA RAINBOW BACKGROUND */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 w-full h-[620px] pointer-events-none z-0 overflow-hidden"
      >
        <Aurora
          colorStops={["#5227FF", "#7cff67", "#6366f1"]}
          amplitude={2.2}
          blend={0.9}
          height={0.65}
          speed={0.45}
          glow={1.2}
          scale={0.95}
          brightness={1.05}
          opacity={0.7}
          lightMode={true}
          direction="top"
          mouseInteraction={true}
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/25 to-white pointer-events-none" />
      </div>

      {/* FOREGROUND CONTENT WITH STRETCHY PAGE MARKER */}
      <div data-stretchy-page className="relative z-10">
        <Navbar />
        <main>
          <FaqsClient />
        </main>

        {/* STRETCHY FOOTER EFFECT RIGHT BEFORE MAIN FOOTER */}
        <StretchyFooter
          windowScroll
          colors={["#5227FF", "#3B82F6", "#22D3EE", "#7cff67", "#6366f1"]}
          maxStretch={240}
        />

        <div id="contact" className="w-full">
          <MeadowRiseFooter
            name="Garry Digital 360"
            heading="Transform your startup with *360° digital scale* today."
            subheading="Custom websites, scalable software, 8K 360° virtual tours, technical SEO, and high-converting video & ad campaigns."
            cta={{ label: "Contact Us", href: "/contact" }}
            tagline="Garry Digital 360 — Accelerating brands through high-impact software and marketing engineering."
            placeholder="Enter your email"
            preset="golden"
          />
        </div>
      </div>
    </div>
  );
}
