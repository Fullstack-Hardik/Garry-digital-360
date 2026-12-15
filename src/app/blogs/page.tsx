import type { Metadata } from "next";
import * as React from "react";
import Navbar from "@/components/navbar";
import Aurora from "@/components/ui/Aurora";
import MeadowRiseFooter from "@/components/ui/meadow-rise-footer";
import { BlogsClient } from "@/components/blogs/blogs-client";

export const metadata: Metadata = {
  alternates: { canonical: "/blogs" },
  title: "Blogs | Garry Digital 360 — Web Engineering, SEO & 360° Insights",
  description:
    "Read insights and engineering guides from Garry Digital 360 on Next.js development, Technical SEO, 360° Virtual Tours, AI automation, and digital marketing.",
};

export default function BlogsPage() {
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

      {/* FOREGROUND CONTENT */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <BlogsClient />
        </main>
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
