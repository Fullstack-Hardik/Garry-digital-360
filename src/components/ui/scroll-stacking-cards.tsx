/**
 * High-Impact Digital Solutions Deck
 * 2-column layout:
 * - Left column: smaller sticky 3D stacking visual cards
 * - Right column: synchronized sticky content panel that dynamically changes as you scroll
 */
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export type Project = {
  name: string;
  category: string;
  summary: string;
  description: string;
  highlights: string[];
  metrics: { label: string; value: string };
  url: string;
  display?: string;
  image: string;
  accent: string;
};

export const DEFAULT_PROJECTS: Project[] = [
  {
    name: "Website Engineering",
    category: "Architecture & Frontend",
    summary: "Ultra-fast Next.js architecture, interactive design systems, and responsive layouts built for conversion.",
    description:
      "We build modern, sub-second web applications tailored for speed, SEO, and user retention. From custom React 19 architectures to responsive micro-interactions, our sites convert visitors into loyal clients.",
    highlights: [
      "Sub-second load speeds with Next.js App Router & SSR",
      "Tailored UI/UX design systems with fluid micro-interactions",
      "Full mobile responsiveness & Core Web Vitals score 95+",
    ],
    metrics: { label: "Average Speed Increase", value: "3.4x Faster" },
    url: "#contact",
    display: "Explore Web Engineering",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1600&q=85",
    accent: "#3b82f6",
  },
  {
    name: "Custom Software & SaaS",
    category: "Full-Stack Development",
    summary: "Scalable enterprise web applications, real-time dashboards, and secure backend systems.",
    description:
      "Transforming complex workflows into seamless digital products. We develop end-to-end custom software solutions, multi-tenant SaaS platforms, robust APIs, and real-time data sync architectures.",
    highlights: [
      "Enterprise-grade security, OAuth 2.0 & role-based permissions",
      "Real-time event tracking, live webhooks & automated data sync",
      "Scalable cloud infrastructure ready for millions of requests",
    ],
    metrics: { label: "Active User Capacity", value: "100k+ Users" },
    url: "#contact",
    display: "Discover Software Stack",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1600&q=85",
    accent: "#6366f1",
  },
  {
    name: "Digital Marketing & PPC",
    category: "Growth & Customer Acquisition",
    summary: "Data-driven performance campaigns on Google & Meta that maximize customer acquisition.",
    description:
      "Stop wasting budget on vanity metrics. We build hyper-targeted paid acquisition campaigns across Meta, Google Ads, and TikTok with automated retargeting funnels that multiply conversion rates.",
    highlights: [
      "High-converting ad creatives & landing page A/B split testing",
      "Granular audience targeting & algorithmic bidding models",
      "Transparent multi-channel attribution & real-time ROI tracking",
    ],
    metrics: { label: "Average Client ROAS", value: "4.8x Return" },
    url: "#contact",
    display: "Scale Ad Campaigns",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1600&q=85",
    accent: "#ec4899",
  },
  {
    name: "360° Virtual Reality Tours",
    category: "Spatial Virtual Experiences",
    summary: "Immersive spatial walkthroughs allowing global customers to step directly into your physical space.",
    description:
      "Allow buyers, diners, and clients to explore properties, hotels, and retail stores from anywhere with interactive hotspots, booking forms, and Google Maps Street View integration.",
    highlights: [
      "Ultra HD 8K photorealistic panoramas with zero lag stutter",
      "Integrated interactive hotspots for immediate bookings & inquiries",
      "Fully compatible with mobile phones, tablets, and VR headsets",
    ],
    metrics: { label: "Inquiry Uplift", value: "+140% Leads" },
    url: "#contact",
    display: "View 360 Experience",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=85",
    accent: "#10b981",
  },
  {
    name: "Search Engine Optimization",
    category: "Organic Visibility & Authority",
    summary: "Dominating organic search results with deep technical SEO, speed audits, and keyword authority.",
    description:
      "We build lasting organic authority. From rigorous technical audits and semantic schema markup to authoritative backlink acquisition, we position your business at the top of high-intent searches.",
    highlights: [
      "Deep semantic indexation, structured schema & clean metadata",
      "High-intent commercial keyword rankings & topic clustering",
      "Consistent growth in organic high-conversion buyer traffic",
    ],
    metrics: { label: "Organic Search Growth", value: "+280% Reach" },
    url: "#contact",
    display: "Audit Your Rankings",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1600&q=85",
    accent: "#f59e0b",
  },
  {
    name: "Cinematic Video Ads & Editing",
    category: "Creative Media & Visuals",
    summary: "Studio-grade visual storytelling, commercial video ads, and viral short-form social reels.",
    description:
      "Captivate attention in the first 2 seconds. Our video production delivers studio-grade visual storytelling, high-tempo social cuts, cinematic color grading, and dynamic sound design built for viral traction.",
    highlights: [
      "Punchy hook-oriented edits designed for TikTok, Reels & Shorts",
      "Commercial-grade sound design, foley & bespoke motion graphics",
      "High-retention pacing optimized for maximum watch time",
    ],
    metrics: { label: "Avg View-Through Rate", value: "72% Retention" },
    url: "#contact",
    display: "Launch Video Campaigns",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1600&q=85",
    accent: "#8b5cf6",
  },
];

// Left side: Compact stacking card
function VisualCard({
  project,
  i,
  progress,
  total,
}: {
  project: Project;
  i: number;
  progress: MotionValue<number>;
  total: number;
}) {
  const prefersReduced = useReducedMotion();
  const cardStart = i / total;
  const cardEnd = (i + 1) / total;

  const y = useTransform(progress, [cardStart, cardEnd], [prefersReduced ? 0 : 120, 0]);
  const rotateX = useTransform(progress, [cardStart, cardEnd], [prefersReduced ? 0 : -10, 0]);
  const scale = useTransform(progress, [cardStart, cardEnd], [prefersReduced ? 1 : 0.95, 1]);
  const opacity = useTransform(progress, [cardStart, cardStart + 0.12 / total, cardEnd], [0.35, 0.9, 1]);

  return (
    <motion.div
      style={{
        y: prefersReduced ? 0 : y,
        rotateX: prefersReduced ? 0 : rotateX,
        scale: prefersReduced ? 1 : scale,
        opacity,
        transformPerspective: 1000,
      }}
      className="sticky top-28 mx-auto w-full max-w-lg rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-xl backdrop-blur-md transition-shadow hover:shadow-2xl"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-950 sm:aspect-[16/11]">
        <img
          src={project.image}
          alt={project.name}
          className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white shadow"
            style={{ backgroundColor: project.accent }}
          >
            <Sparkles className="h-3 w-3" />
            0{i + 1}
          </span>
          <span className="rounded-full bg-black/50 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-md">
            {project.category}
          </span>
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div>
            <h4 className="text-lg font-bold text-white drop-shadow-md sm:text-xl">
              {project.name}
            </h4>
            <span className="text-[11px] text-slate-200 font-medium">Garry Digital 360</span>
          </div>
          <div className="rounded-lg bg-black/60 px-2.5 py-1 backdrop-blur-md border border-white/10 text-right">
            <div className="text-[10px] text-slate-300 font-medium">{project.metrics.label}</div>
            <div className="text-xs font-bold text-emerald-400">{project.metrics.value}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Right side: Synchronized content panel for the active card
function ContentPanel({
  project,
  i,
  progress,
  total,
}: {
  project: Project;
  i: number;
  progress: MotionValue<number>;
  total: number;
}) {
  const isFirst = i === 0;
  const isLast = i === total - 1;

  // Active interval for this card
  const start = i / total;
  const peak = (i + 0.5) / total;
  const end = (i + 1) / total;

  // Fade in at card start, stay fully visible, then fade out as next one arrives (unless last)
  const fadeInRange = isFirst ? [0, 0.05] : [Math.max(0, start - 0.06), start + 0.04];
  const fadeOutRange = isLast ? [end - 0.02, 1] : [end - 0.06, end];

  const opacity = useTransform(
    progress,
    [fadeInRange[0], fadeInRange[1], fadeOutRange[0], fadeOutRange[1]],
    [isFirst ? 1 : 0, 1, 1, isLast ? 1 : 0]
  );

  const y = useTransform(
    progress,
    [fadeInRange[0], fadeInRange[1], fadeOutRange[0], fadeOutRange[1]],
    [isFirst ? 0 : 25, 0, 0, isLast ? 0 : -25]
  );

  const pointerEvents = useTransform(
    progress,
    (v) => (v >= (isFirst ? 0 : start - 0.04) && v <= (isLast ? 1 : end) ? "auto" : "none")
  );

  return (
    <motion.div
      style={{
        opacity,
        y,
        pointerEvents,
      }}
      className="absolute inset-0 flex flex-col justify-center"
    >
      <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 sm:p-8 shadow-xl backdrop-blur-md">
        <div className="flex items-center gap-2 mb-3">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: project.accent }}
          />
          <span
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: project.accent }}
          >
            {project.category}
          </span>
          <span className="text-xs text-slate-400 font-mono ml-auto">
            0{i + 1} / 0{total}
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          {project.name}
        </h3>

        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          {project.description}
        </p>

        <div className="mt-5 space-y-2.5">
          {project.highlights.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: project.accent }}
              />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-wide text-slate-400 font-semibold block">
              {project.metrics.label}
            </span>
            <span className="text-xl sm:text-2xl font-black text-slate-900">
              {project.metrics.value}
            </span>
          </div>

          <a
            href={project.url}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md transition-all hover:scale-105 hover:shadow-lg active:scale-95"
            style={{ backgroundColor: project.accent }}
          >
            <span>{project.display || "Get In Touch"}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export function ScrollStackingCards({
  projects = DEFAULT_PROJECTS,
  className,
}: {
  projects?: Project[];
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section
      ref={containerRef}
      className={cn("relative w-full py-6", className)}
      style={{ height: `${projects.length * 90}vh` }}
    >
      {/* Section Header */}
      <div className="sticky top-8 z-20 mb-4 px-4 text-center pointer-events-none">
        <span className="inline-block rounded-full bg-blue-50/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-700 ring-1 ring-blue-700/10 backdrop-blur-md">
          Tailored Capabilities
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl drop-shadow-sm">
          High-Impact Digital Solutions
        </h2>
        <p className="mx-auto mt-1 max-w-xl text-xs text-slate-600 sm:text-sm">
          Explore our specialized services — delivered with precision, speed, and proven returns.
        </p>
      </div>

      {/* 2-Column Responsive Layout: Left Stacking Cards, Right Sticky Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (5 cols): Compact 3D Stacking Cards */}
          <div className="lg:col-span-5 relative space-y-16 py-4">
            {projects.map((project, idx) => (
              <VisualCard
                key={project.name}
                project={project}
                i={idx}
                progress={smoothProgress}
                total={projects.length}
              />
            ))}
          </div>

          {/* Right Column (7 cols): Sticky Content Container */}
          <div className="hidden lg:block lg:col-span-7 sticky top-28 h-[480px]">
            <div className="relative w-full h-full">
              {projects.map((project, idx) => (
                <ContentPanel
                  key={project.name}
                  project={project}
                  i={idx}
                  progress={smoothProgress}
                  total={projects.length}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ScrollStackingCards;
