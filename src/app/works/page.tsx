"use client";

import * as React from "react";
import Navbar from "@/components/navbar";
import { HeroCarousel, type HeroCarouselItem } from "@/components/ui/hero-carousel";
import MeadowRiseFooter from "@/components/ui/meadow-rise-footer";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Sparkles } from "lucide-react";

const SHOWCASE_ART = (name: string) =>
  `https://pub-45c4a3d9611041d08fe82d52599b72b0.r2.dev/primary-showcase-assets/${name}.jpg`;

// Projects directly from hardiky.vercel.app/projects with matching editorial shaders & details
const ALL_PROJECTS: HeroCarouselItem[] = [
  {
    id: "olive-health",
    title: "Olive Health\nCare Clinic",
    image: SHOWCASE_ART("prismatic-rift-anime"),
    credit: "HEALTHCARE & HOLISTIC WELLNESS — PUNE",
    meta: ["REACT", "NEXT.JS", "WHATSAPP API", "TAILWIND"],
    accent: "#00c8ff",
    href: "https://www.olivehealthcareclinic.com/",
  },
  {
    id: "divine-wheel",
    title: "Divine Wheel\nOf Fortune",
    image: SHOWCASE_ART("black-hole-ember-clouds"),
    credit: "SPIRITUAL GUIDANCE & READINGS — NATASSHA SHARRMA",
    meta: ["REACT", "VITE", "FRAMER MOTION", "E-COMMERCE"],
    accent: "#ff4114",
    href: "https://divinewheeloffortune.com/",
  },
  {
    id: "hrdkpen",
    title: "HRDKPen\nCode IDE",
    image: SHOWCASE_ART("neon-cave-portal-silhouette"),
    credit: "REAL-TIME COMPILATION & AI CODING TERMINAL",
    meta: ["REACT", "CODEMIRROR", "NODE.JS", "SOCKET.IO"],
    accent: "#7b61ff",
    href: "https://hrdkpen-code.vercel.app",
  },
  {
    id: "vertex-crm",
    title: "Vertex\nCRM Dashboard",
    image: SHOWCASE_ART("red-ribbon-typography"),
    credit: "ENTERPRISE TASK MANAGEMENT & EMPLOYEE LOGS",
    meta: ["NEXT.JS", "PRISMA", "POSTGRESQL", "AUTH"],
    accent: "#e5231b",
    href: "https://vertexcrm.vercel.app/",
  },
  {
    id: "vertexiae",
    title: "Vertexiae\nHR Platform",
    image: SHOWCASE_ART("celestial-light-figure"),
    credit: "END-TO-END EVENT BOOKING & ANALYTICS SUITE",
    meta: ["NEXT.JS", "FIREBASE", "STRIPE", "ANALYTICS"],
    accent: "#2f7bff",
    href: "https://github.com/fullstack-hardik",
  },
  {
    id: "earnetix-hub",
    title: "Earnetix\nTask Hub",
    image: SHOWCASE_ART("neon-portrait-uplight"),
    credit: "DRAG-AND-DROP KANBAN & WORKFLOW AUTOMATION",
    meta: ["REACT", "REDUX", "EXPRESS", "MONGODB"],
    accent: "#ff2f9c",
    href: "https://github.com/fullstack-hardik",
  },
  {
    id: "garry-360",
    title: "Garry\nDigital 360",
    image: SHOWCASE_ART("indigo-liquid-marble"),
    credit: "3D SPATIAL VIRTUAL TOURS & DIGITAL MARKETING",
    meta: ["THREE.JS", "NEXT.JS", "WEBGL", "360 MEDIA"],
    accent: "#4356c8",
    href: "https://github.com/fullstack-hardik",
  },
  {
    id: "delta-traders",
    title: "Delta\nTraders Hub",
    image: SHOWCASE_ART("rocket-launch-gradient"),
    credit: "LIVE MARKET INTEGRATIONS & TRADING DASHBOARDS",
    meta: ["REACT", "WEBSOCKETS", "CHART.JS", "FINTECH"],
    accent: "#14307a",
    href: "https://github.com/fullstack-hardik",
  },
  {
    id: "ratna-kanchan",
    title: "Ratna\nKanchan Jewels",
    image: SHOWCASE_ART("astronaut-cosmic-wave"),
    credit: "LUXURY E-COMMERCE WITH INTERACTIVE VISUALIZERS",
    meta: ["NEXT.JS", "SHOPIFY API", "TAILWIND", "EDGE"],
    accent: "#ff3b6b",
    href: "https://github.com/fullstack-hardik",
  },
];

export default function WorksPage() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* Navbar with dark theme integration */}
      <div className="relative z-30">
        <Navbar />
      </div>

      <main className="relative z-10 pt-6 pb-20">
        {/* Header with Navigation and Badge */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-8 pb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md transition-all hover:bg-white/20 hover:scale-105"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/20 px-3.5 py-1 text-xs font-semibold tracking-wide text-purple-300 ring-1 ring-purple-500/30">
              <Sparkles className="h-3 w-3 text-purple-400" />
              Portfolio & Deployments
            </span>
          </div>

          <h1 className="font-changa text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-wide text-white drop-shadow-lg">
            Our Works
          </h1>

          <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            A comprehensive gallery of client platforms, custom software architectures, AI portals, and 360° virtual tours delivered by Garry Digital 360.
          </p>
        </div>

        {/* Full-Bleed Editorial Hero Carousel Stage */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
          <div className="relative w-full h-[640px] md:h-[760px] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/15">
            <HeroCarousel
              items={ALL_PROJECTS}
              defaultIndex={0}
              brand="GARRY DIGITAL 360"
              autoplay={true}
              autoplayDelay={4500}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <div id="contact" className="w-full">
        <MeadowRiseFooter
          name="Garry Digital 360"
          heading="Ready to build your *next digital venture*?"
          subheading="Partner with us to engineer high-velocity software, web applications, 360° virtual tours, and growth marketing."
          cta={{ label: "Start A Project", href: "#contact" }}
          tagline="Garry Digital 360 — Accelerating brands through high-impact software and marketing engineering."
          preset="golden"
        />
      </div>
    </div>
  );
}

