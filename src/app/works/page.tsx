"use client";

import * as React from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import GradientASCII from "@/components/ui/GradientASCII";
import { HeroCarousel, type HeroCarouselItem } from "@/components/ui/hero-carousel";
import MeadowRiseFooter from "@/components/ui/meadow-rise-footer";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Sparkles } from "lucide-react";

function cartoonSvg(bg1: string, bg2: string, accent: string, motif: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="1000" fill="url(#g)"/>
    <circle cx="650" cy="180" r="190" fill="${accent}" opacity="0.2"/>
    <circle cx="150" cy="820" r="220" fill="#ffffff" opacity="0.1"/>
    <path d="M0 780 Q220 710 420 790 T800 760 L800 1000 L0 1000 Z" fill="#0f172a" opacity="0.22"/>
    ${motif}
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const ALL_PROJECTS: HeroCarouselItem[] = [
  {
    id: "olive-health",
    title: "Olive Health\nCare Clinic",
    image: cartoonSvg(
      "#064e3b",
      "#0ea5e9",
      "#5eead4",
      `<rect x="210" y="290" width="380" height="360" rx="48" fill="#ffffff" stroke="#0f172a" stroke-width="14"/>
       <rect x="355" y="370" width="90" height="200" rx="22" fill="#10b981" stroke="#0f172a" stroke-width="10"/>
       <rect x="300" y="425" width="200" height="90" rx="22" fill="#10b981" stroke="#0f172a" stroke-width="10"/>
       <circle cx="240" cy="240" r="34" fill="#fde047" stroke="#0f172a" stroke-width="10"/>
       <path d="M560 220 Q620 180 640 240 Q590 280 560 220 Z" fill="#34d399" stroke="#0f172a" stroke-width="10"/>`
    ),
    credit: "HEALTHCARE & HOLISTIC WELLNESS — PUNE",
    meta: ["REACT", "NEXT.JS", "WHATSAPP API", "TAILWIND"],
    accent: "#10b981",
    href: "https://www.olivehealthcareclinic.com/",
  },
  {
    id: "divine-wheel",
    title: "Divine Wheel\nOf Fortune",
    image: cartoonSvg(
      "#3b0764",
      "#f97316",
      "#fde047",
      `<circle cx="400" cy="480" r="210" fill="#fef08a" stroke="#0f172a" stroke-width="14"/>
       <circle cx="400" cy="480" r="155" fill="#a855f7" stroke="#0f172a" stroke-width="12"/>
       <path d="M400 270 L400 690 M190 480 L610 480 M252 332 L548 628 M548 332 L252 628" stroke="#0f172a" stroke-width="10"/>
       <circle cx="400" cy="480" r="46" fill="#fb923c" stroke="#0f172a" stroke-width="12"/>
       <polygon points="400,210 430,275 370,275" fill="#ef4444" stroke="#0f172a" stroke-width="10"/>`
    ),
    credit: "SPIRITUAL GUIDANCE & READINGS — NATASSHA SHARRMA",
    meta: ["REACT", "VITE", "FRAMER MOTION", "E-COMMERCE"],
    accent: "#f97316",
    href: "https://divinewheeloffortune.com/",
  },
  {
    id: "hrdkpen",
    title: "HRDKPen\nCode IDE",
    image: cartoonSvg(
      "#1e1b4b",
      "#6366f1",
      "#38bdf8",
      `<rect x="160" y="290" width="480" height="360" rx="36" fill="#0f172a" stroke="#e2e8f0" stroke-width="12"/>
       <circle cx="215" cy="340" r="14" fill="#ef4444"/>
       <circle cx="258" cy="340" r="14" fill="#fbbf24"/>
       <circle cx="301" cy="340" r="14" fill="#22c55e"/>
       <path d="M270 480 L220 435 L270 390 M530 480 L580 435 L530 390 M420 375 L380 495" fill="none" stroke="#38bdf8" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
       <rect x="230" y="545" width="240" height="26" rx="13" fill="#a855f7"/>`
    ),
    credit: "REAL-TIME COMPILATION & AI CODING TERMINAL",
    meta: ["REACT", "CODEMIRROR", "NODE.JS", "SOCKET.IO"],
    accent: "#7b61ff",
    href: "https://hrdkpen-code.vercel.app",
  },
  {
    id: "vertex-crm",
    title: "Vertex\nCRM Dashboard",
    image: cartoonSvg(
      "#7f1d1d",
      "#ef4444",
      "#fca5a5",
      `<rect x="170" y="290" width="460" height="360" rx="36" fill="#ffffff" stroke="#0f172a" stroke-width="14"/>
       <rect x="220" y="470" width="70" height="120" rx="16" fill="#3b82f6" stroke="#0f172a" stroke-width="10"/>
       <rect x="320" y="400" width="70" height="190" rx="16" fill="#f59e0b" stroke="#0f172a" stroke-width="10"/>
       <rect x="420" y="340" width="70" height="250" rx="16" fill="#ef4444" stroke="#0f172a" stroke-width="10"/>
       <rect x="520" y="315" width="60" height="275" rx="16" fill="#10b981" stroke="#0f172a" stroke-width="10"/>`
    ),
    credit: "ENTERPRISE TASK MANAGEMENT & EMPLOYEE LOGS",
    meta: ["NEXT.JS", "PRISMA", "POSTGRESQL", "AUTH"],
    accent: "#e5231b",
    href: "https://vertexcrm.vercel.app/",
  },
  {
    id: "vertexiae",
    title: "Vertexiae\nHR Platform",
    image: cartoonSvg(
      "#172554",
      "#2563eb",
      "#93c5fd",
      `<circle cx="400" cy="400" r="95" fill="#fde047" stroke="#0f172a" stroke-width="14"/>
       <path d="M240 650 C240 535 560 535 560 650 Z" fill="#60a5fa" stroke="#0f172a" stroke-width="14"/>
       <circle cx="245" cy="445" r="56" fill="#f472b6" stroke="#0f172a" stroke-width="12"/>
       <circle cx="555" cy="445" r="56" fill="#34d399" stroke="#0f172a" stroke-width="12"/>`
    ),
    credit: "END-TO-END EVENT BOOKING & ANALYTICS SUITE",
    meta: ["NEXT.JS", "FIREBASE", "STRIPE", "ANALYTICS"],
    accent: "#2f7bff",
    href: "https://github.com/fullstack-hardik",
  },
  {
    id: "earnetix-hub",
    title: "Earnetix\nTask Hub",
    image: cartoonSvg(
      "#831843",
      "#ec4899",
      "#fbcfe8",
      `<rect x="175" y="280" width="130" height="340" rx="26" fill="#fef08a" stroke="#0f172a" stroke-width="12"/>
       <rect x="335" y="320" width="130" height="300" rx="26" fill="#93c5fd" stroke="#0f172a" stroke-width="12"/>
       <rect x="495" y="260" width="130" height="360" rx="26" fill="#86efac" stroke="#0f172a" stroke-width="12"/>
       <circle cx="560" cy="330" r="28" fill="#ffffff" stroke="#0f172a" stroke-width="10"/>`
    ),
    credit: "DRAG-AND-DROP KANBAN & WORKFLOW AUTOMATION",
    meta: ["REACT", "REDUX", "EXPRESS", "MONGODB"],
    accent: "#ff2f9c",
    href: "https://github.com/fullstack-hardik",
  },
  {
    id: "garry-360",
    title: "Garry\nDigital 360",
    image: cartoonSvg(
      "#0c4a6e",
      "#4f46e5",
      "#67e8f9",
      `<ellipse cx="400" cy="480" rx="240" ry="95" fill="none" stroke="#67e8f9" stroke-width="16"/>
       <circle cx="400" cy="480" r="145" fill="#ffffff" stroke="#0f172a" stroke-width="14"/>
       <circle cx="400" cy="480" r="72" fill="#3b82f6" stroke="#0f172a" stroke-width="12"/>
       <circle cx="425" cy="455" r="22" fill="#ffffff"/>`
    ),
    credit: "3D SPATIAL VIRTUAL TOURS & DIGITAL MARKETING",
    meta: ["THREE.JS", "NEXT.JS", "WEBGL", "360 MEDIA"],
    accent: "#4356c8",
    href: "https://github.com/Fullstack-Hardik/Garry-digital-360",
  },
  {
    id: "delta-traders",
    title: "Delta\nTraders Hub",
    image: cartoonSvg(
      "#022c22",
      "#0284c7",
      "#4ade80",
      `<path d="M160 610 L290 480 L400 540 L600 310" fill="none" stroke="#4ade80" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
       <polygon points="620,290 545,300 595,365" fill="#4ade80" stroke="#0f172a" stroke-width="10"/>
       <circle cx="290" cy="480" r="24" fill="#fde047" stroke="#0f172a" stroke-width="10"/>
       <circle cx="400" cy="540" r="24" fill="#fde047" stroke="#0f172a" stroke-width="10"/>`
    ),
    credit: "LIVE MARKET INTEGRATIONS & TRADING DASHBOARDS",
    meta: ["REACT", "WEBSOCKETS", "CHART.JS", "FINTECH"],
    accent: "#22c55e",
    href: "https://github.com/fullstack-hardik",
  },
  {
    id: "ratna-kanchan",
    title: "Ratna\nKanchan Jewels",
    image: cartoonSvg(
      "#4c0519",
      "#e11d48",
      "#fda4af",
      `<polygon points="400,280 570,410 400,670 230,410" fill="#67e8f9" stroke="#0f172a" stroke-width="14" stroke-linejoin="round"/>
       <polygon points="400,280 480,410 400,670 320,410" fill="#bae6fd" stroke="#0f172a" stroke-width="10"/>
       <line x1="230" y1="410" x2="570" y2="410" stroke="#0f172a" stroke-width="12"/>
       <circle cx="200" cy="270" r="20" fill="#fde047"/>
       <circle cx="605" cy="295" r="16" fill="#fde047"/>`
    ),
    credit: "LUXURY E-COMMERCE WITH INTERACTIVE VISUALIZERS",
    meta: ["NEXT.JS", "SHOPIFY API", "TAILWIND", "EDGE"],
    accent: "#ff3b6b",
    href: "https://github.com/fullstack-hardik",
  },
];

export default function WorksPage() {
  notFound();
}

function WorksPageDisabled() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* FULL-SCREEN INTERACTIVE GRADIENT ASCII BACKGROUND */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
      >
        <GradientASCII
          colors={["#0b1536", "#1e3fd8", "#38bdf8", "#a5d8ff"]}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={18}
          density={0.8}
          glow={0.25}
          speed={0.85}
          mouseInteraction={true}
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-transparent to-slate-950/75" />
      </div>

      {/* Navbar */}
      <div className="relative z-30">
        <Navbar />
      </div>

      <main className="relative z-10 pt-6 pb-20">
        {/* Header */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-8 pb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md border border-white/15 transition-all hover:bg-white/20 hover:scale-105"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/20 px-3.5 py-1 text-xs font-semibold tracking-wide text-sky-200 ring-1 ring-sky-400/30 backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-sky-300" />
              Portfolio &amp; Deployments
            </span>
          </div>

          <h1 className="font-sans text-4xl sm:text-6xl md:text-7xl font-normal tracking-[-0.03em] leading-[1.05] text-white drop-shadow-lg">
            Our Works
          </h1>

          <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Client platforms, custom software architectures, AI portals, and 360° virtual tours crafted by Garry Digital 360.
          </p>
        </div>

        {/* Full-Bleed Editorial Hero Carousel Stage */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
          <div className="relative w-full h-[600px] md:h-[720px] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/20 backdrop-blur-md">
            <HeroCarousel
              items={ALL_PROJECTS}
              defaultIndex={0}
              brand="GARRY DIGITAL 360"
              autoplay={true}
              autoplayDelay={4500}
            />
          </div>
        </div>

        {/* Cartoonish Card Showcase Grid */}
        <section aria-label="Featured Projects Grid" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALL_PROJECTS.map((project) => (
              <a
                key={project.id}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-3xl bg-white/[0.07] hover:bg-white/[0.12] backdrop-blur-xl border border-white/15 p-4 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10">
                    <img
                      src={project.image}
                      alt={project.title.replace("\n", " ")}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="px-1 pt-4">
                    <p className="text-[10.5px] font-mono uppercase tracking-[0.18em] text-sky-300/85">
                      {project.credit}
                    </p>
                    <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-white">
                      {project.title.replace("\n", " ")}
                    </h2>
                  </div>
                </div>

                <div className="px-1 pt-4 mt-4 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.meta?.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300 group-hover:text-white transition-colors shrink-0">
                    Visit
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <div id="contact" className="relative z-10 w-full">
        <MeadowRiseFooter
          name="Garry Digital 360"
          heading="Ready to build your *next digital venture*?"
          subheading="Partner with us to engineer high-velocity software, web applications, 360° virtual tours, and growth marketing."
          cta={{ label: "Start A Project", href: "/contact#contact-form" }}
          tagline="Garry Digital 360 — Accelerating brands through high-impact software and marketing engineering."
          socialTitle="Connect"
          preset="golden"
        />
      </div>
    </div>
  );
}
