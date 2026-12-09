"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { SpinViewer, type SpinModelKind, type SpinPinNote } from "@/components/ui/spin-viewer";
import { ChevronLeft, ChevronRight, Compass, Rotate3d } from "lucide-react";

interface TourIframeSlide {
  id: string;
  title: string;
  location: string;
  category: string;
  embedUrl: string;
}

const TOUR_SLIDES: TourIframeSlide[] = [
  {
    id: "taj-panorama",
    title: "Monumental Heritage 360° Walkthrough",
    location: "Agra, India · Google Street View 360°",
    category: "Heritage & Tourism",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!4v1700000000000!6m8!1m7!1sCAoSLEFGMVFpcE50T2V0Q0d1Z1ZJc21vN0J1YUNoWmZ1b1h2eVlRckJ2RUVt!2m2!1d27.1751448!2d78.0421422!3f180!4f0!5f0.7820865974627469",
  },
  {
    id: "showroom-360",
    title: "Luxury Retail & Showroom 360° Tour",
    location: "New Delhi NCR · Interactive Interior",
    category: "Retail & Showrooms",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!4v1700000000001!6m8!1m7!1sCAoSLEFGMVFpcE9fS3J0V1l5bU1jZ21sY0d4ZzF6WmR1N055Z3hYb0x1b0lO!2m2!1d28.6139391!2d77.2090212!3f90!4f0!5f0.7820865974627469",
  },
  {
    id: "hospitality-360",
    title: "Resort & Hospitality 360° Experience",
    location: "Jaipur, India · 8K HDR Panorama",
    category: "Hotels & Resorts",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!4v1700000000002!6m8!1m7!1sCAoSLEFGMVFpcE52Z3l5VzV1R3lYcU5zN2t5M0h1d091Q3h1QnF5V2l1eHlV!2m2!1d26.9124336!2d75.7872709!3f45!4f5!5f0.7820865974627469",
  },
];

const HOW_360_TEXT =
  "We capture your real physical space with 8K HDR 360° cameras, stitch every angle seamlessly without blind spots, embed interactive hotspots, and publish directly to Google Maps and your website so customers walk inside before they ever visit.";

interface ModelCard {
  id: SpinModelKind;
  name: string;
  subtitle: string;
  accent: string;
  notes: SpinPinNote[];
}

const MODELS_3D: ModelCard[] = [
  {
    id: "camera360",
    name: "8K 360° Camera Rig",
    subtitle: "Dual-Fisheye Spatial Capture",
    accent: "#38bdf8",
    notes: [
      {
        id: "lens-f",
        label: "Dual 8K HDR Optics",
        detail: "Captures full 360° × 180° spherical panoramas in a single bracketed exposure.",
        position: [0, 0.36, 0.38],
      },
      {
        id: "mount",
        label: "Precision Nodal Mount",
        detail: "Eliminates parallax seams when stitching indoor rooms and showrooms.",
        position: [0, -1.02, 0.2],
      },
    ],
  },
  {
    id: "pavilion",
    name: "Showroom Pavilion",
    subtitle: "Interactive Architectural Walkthrough",
    accent: "#818cf8",
    notes: [
      {
        id: "glass",
        label: "Floor-to-Ceiling Clarity",
        detail: "HDR balancing keeps both bright windows and interior details crisp.",
        position: [0.85, -0.2, 0.7],
      },
      {
        id: "roof",
        label: "Google Street View Sync",
        detail: "Linked directly to your Google Business Profile for higher Maps trust.",
        position: [0, 0.45, 0.5],
      },
    ],
  },
  {
    id: "lens",
    name: "Cinema Prime Lens",
    subtitle: "Photogrammetry & Product Spin",
    accent: "#2dd4bf",
    notes: [
      {
        id: "glass-el",
        label: "Aspherical Optical Element",
        detail: "Zero edge distortion for razor-sharp architectural virtual tours.",
        position: [0, 0.15, 0.78],
      },
      {
        id: "ring",
        label: "Manual Focus Calibration",
        detail: "Tuned for low-light hospitality, clinic, and luxury retail shoots.",
        position: [0.75, 0, 0.2],
      },
    ],
  },
  {
    id: "globe",
    name: "Spatial 360° Globe",
    subtitle: "Global Maps & Web Discovery",
    accent: "#a78bfa",
    notes: [
      {
        id: "orbit",
        label: "360° Spherical Mapping",
        detail: "Seamless navigation nodes let visitors jump from room to room effortlessly.",
        position: [1.1, 0.4, 0.4],
      },
      {
        id: "core",
        label: "Sub-Second WebGL Player",
        detail: "Runs smoothly on mobile and desktop browsers with zero app installs.",
        position: [0, -0.4, 0.95],
      },
    ],
  },
  {
    id: "crystal",
    name: "Optical Prism Core",
    subtitle: "Real-Time 3D Web Showcase",
    accent: "#f472b6",
    notes: [
      {
        id: "facet",
        label: "Interactive Product 3D",
        detail: "Embed rotatable 3D models directly on your e-commerce or brand pages.",
        position: [0.75, 0.2, 0.55],
      },
    ],
  },
];

function WhiteScrollWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className="relative inline-block mr-[0.26em]">
      <span className="font-semibold invisible select-none" aria-hidden="true">
        {word}
      </span>
      <span className="absolute inset-0 font-light text-white/30" aria-hidden="true">
        {word}
      </span>
      <motion.span style={{ opacity }} className="absolute inset-0 font-semibold text-white">
        {word}
      </motion.span>
    </span>
  );
}

export function Tours360Client() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [activeModel, setActiveModel] = useState<ModelCard>(MODELS_3D[0]);
  const reduced = useReducedMotion();

  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start 0.85", "end 0.35"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 75, damping: 24, mass: 0.45 });
  const activeProgress = reduced ? scrollYProgress : smoothProgress;
  const words = HOW_360_TEXT.split(" ");

  const currentSlide = TOUR_SLIDES[slideIndex];
  const prevSlide = () => setSlideIndex((i) => (i - 1 + TOUR_SLIDES.length) % TOUR_SLIDES.length);
  const nextSlide = () => setSlideIndex((i) => (i + 1) % TOUR_SLIDES.length);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-20 space-y-20">
      {/* 1. HEADER + CLEAR 360° IFRAME CAROUSEL */}
      <section aria-label="360 Virtual Tour Iframes">
        <div className="text-center max-w-3xl mx-auto mb-10 pt-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1 text-xs font-medium tracking-wide text-sky-200 mb-4">
            <Compass className="h-3.5 w-3.5 text-sky-300" />
            Interactive 360° Virtual Tours
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] leading-[1.06] text-white">
            Explore Spaces in 360°
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Drag, look around, and step inside real 360° panoramas captured and published for Google Maps and the web.
          </p>
        </div>

        {/* Iframe Carousel Frame */}
        <div className="rounded-3xl bg-slate-950/65 backdrop-blur-2xl border border-white/15 p-3 sm:p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.75)]">
          <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-3">
            <div>
              <span className="text-[10.5px] font-mono uppercase tracking-[0.2em] text-sky-300">
                {currentSlide.category}
              </span>
              <h2 className="text-lg sm:text-xl font-semibold text-white">
                {currentSlide.title}
              </h2>
              <p className="text-xs text-slate-400">{currentSlide.location}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous 360 tour"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-xs font-mono text-slate-300 px-1.5">
                0{slideIndex + 1} / 0{TOUR_SLIDES.length}
              </span>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next 360 tour"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative w-full h-[420px] sm:h-[520px] md:h-[560px] rounded-2xl overflow-hidden bg-slate-900 border border-white/10">
            <iframe
              key={currentSlide.id}
              src={currentSlide.embedUrl}
              title={currentSlide.title}
              className="h-full w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Slide selector pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4 pb-1">
            {TOUR_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setSlideIndex(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  idx === slideIndex
                    ? "bg-white text-slate-950 shadow-sm"
                    : "bg-white/10 text-slate-300 hover:bg-white/20 border border-white/10"
                }`}
              >
                {slide.category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. WHITE THIN FONT SCROLL-TO-BOLD: HOW 360° WORKS */}
      <section ref={scrollRef} aria-label="How 360 Works" className="mx-auto max-w-4xl py-6">
        <div className="rounded-[2rem] bg-white/[0.06] backdrop-blur-2xl border border-white/15 px-7 py-10 sm:px-14 sm:py-16">
          <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-sky-300/90 mb-6">
            Scroll to Read — How 360° Works
          </p>
          <p className="font-editorial text-[1.85rem] sm:text-[2.6rem] md:text-[3rem] leading-[1.24] tracking-[-0.015em] font-light">
            {words.map((word, i) => {
              const start = (i / words.length) * 0.82;
              const end = Math.min(1, start + 0.18);
              return (
                <WhiteScrollWord
                  key={`${word}-${i}`}
                  word={word}
                  progress={activeProgress}
                  range={[start, end]}
                />
              );
            })}
          </p>
        </div>
      </section>

      {/* 3. INTERACTIVE 3D MODELS SECTION (SPIN VIEWER + CLICKABLE 3D OBJECT CARDS) */}
      <section aria-label="Interactive 3D Models Showcase">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1 text-xs font-medium text-sky-200 mb-3">
            <Rotate3d className="h-3.5 w-3.5 text-sky-300" />
            360° Interactive 3D Objects
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-normal tracking-[-0.028em] text-white">
            Inspect Our 3D Models
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Click any 3D object card below to load it into the live 360° Spin Viewer. Drag to rotate with momentum and tap numbered pins.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left/Top: Live 360° SpinViewer Stage */}
          <div className="lg:col-span-7 relative h-[440px] sm:h-[520px] rounded-3xl bg-slate-950/60 backdrop-blur-2xl border border-white/15 overflow-hidden shadow-2xl">
            <div className="pointer-events-none absolute top-4 left-5 z-20">
              <div className="text-[10.5px] font-mono uppercase tracking-[0.2em] text-sky-300">
                Live 360° Spin Viewer
              </div>
              <div className="text-lg font-semibold text-white">{activeModel.name}</div>
            </div>
            <SpinViewer
              model={activeModel.id}
              accent={activeModel.accent}
              notes={activeModel.notes}
              autoSpin={true}
            />
          </div>

          {/* Right: Clickable 3D Object Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {MODELS_3D.map((item) => {
              const selected = activeModel.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveModel(item)}
                  className={`w-full text-left rounded-2xl p-4 sm:p-5 backdrop-blur-xl border transition-all duration-200 cursor-pointer ${
                    selected
                      ? "bg-white/18 border-sky-300/60 shadow-[0_12px_35px_-10px_rgba(56,189,248,0.35)]"
                      : "bg-white/[0.06] hover:bg-white/[0.11] border-white/15"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-base font-semibold text-white">{item.name}</div>
                      <div className="text-xs text-slate-300 mt-0.5">{item.subtitle}</div>
                    </div>
                    <span
                      className="h-3 w-3 rounded-full shrink-0"
                      style={{
                        backgroundColor: item.accent,
                        boxShadow: selected ? `0 0 14px ${item.accent}` : "none",
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
