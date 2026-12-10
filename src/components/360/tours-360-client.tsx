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
import { ChevronLeft, ChevronRight, Compass, ExternalLink, MapPin } from "lucide-react";

interface TourIframeSlide {
  id: string;
  title: string;
  location: string;
  category: string;
  embedUrl: string;
}

const GARRY_MAPS_360_URL = "https://www.google.com/maps/contrib/114697178034099929558";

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

const BENEFITS = [
  {
    num: "01",
    title: "24/7 Open Showroom",
    text: "Your showroom, clinic, hotel, or campus stays open round the clock—visitors explore every corner directly from their phone.",
  },
  {
    num: "02",
    title: "Higher Google Maps & SEO Rank",
    text: "Verified 360° Street View imagery increases engagement and dwell time on Google Maps, helping your business rank above local competitors.",
  },
  {
    num: "03",
    title: "Instant Trust & More Walk-Ins",
    text: "Real panoramic transparency removes guesswork. Customers who experience your space in 360° arrive confident and ready to buy.",
  },
  {
    num: "04",
    title: "Works Everywhere",
    text: "Embeds seamlessly inside your website via clean iframe and links directly to your Google Business Profile with zero app downloads.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "Step 01",
    title: "Site Survey & Lighting Check",
    detail: "We plan camera positions, entry flow, and ambient lighting so every room connects naturally.",
  },
  {
    step: "Step 02",
    title: "8K HDR 360° Camera Capture",
    detail: "Using calibrated spherical optics, we shoot multi-bracketed HDR panoramas with zero blind spots.",
  },
  {
    step: "Step 03",
    title: "Stitching & Interactive Hotspots",
    detail: "Every frame is color-graded, stitched cleanly, and connected with floor navigation arrows.",
  },
  {
    step: "Step 04",
    title: "Google Maps & Web Embed",
    detail: "Published to Google Street View and delivered as a fast, responsive iframe for your website.",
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
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-24 space-y-20">
      {/* 1. HEADER + GOOGLE MAPS 360° TRUSTED LINK + IFRAME CAROUSEL */}
      <section aria-label="360 Virtual Tour Iframes">
        <div className="text-center max-w-3xl mx-auto mb-10 pt-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1 text-xs font-medium tracking-wide text-sky-200 mb-4">
            <Compass className="h-3.5 w-3.5 text-sky-300" />
            Google Street View &amp; 360° Virtual Tours
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] leading-[1.06] text-white">
            Explore Spaces in 360°
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Drag, look around, and step inside real 360° panoramas captured and published for Google Maps and the web.
          </p>

          {/* Direct Garry Digital 360 Google Maps 3D/360° Portfolio Link */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={GARRY_MAPS_360_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-white text-slate-950 px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-[0_10px_30px_-8px_rgba(56,189,248,0.5)] transition-all duration-300 hover:scale-105 hover:bg-sky-50"
            >
              <MapPin className="h-4 w-4 text-red-500 shrink-0" />
              <span>View Garry Digital 360 on Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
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
              <a
                href={GARRY_MAPS_360_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 px-3 py-1.5 text-xs font-medium text-sky-200 transition-colors"
              >
                <MapPin className="h-3.5 w-3.5 text-red-400" />
                <span>Maps Profile</span>
                <ExternalLink className="h-3 w-3" />
              </a>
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
      <section ref={scrollRef} aria-label="How 360 Works" className="mx-auto max-w-4xl py-4">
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

      {/* 3. EDITORIAL PAPER SHEET: 360° KE FAYDE & KAISE KAAM KARTA HAI */}
      <section aria-label="360 Virtual Tour Field Guide" className="mx-auto max-w-4xl">
        <article
          className="relative rounded-2xl bg-[#fbf8f1] text-slate-900 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.65),0_2px_8px_rgba(0,0,0,0.2)] border border-stone-300/80 overflow-hidden"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(148, 163, 184, 0.14) 31px, rgba(148, 163, 184, 0.14) 32px)",
          }}
        >
          {/* Paper Left Margin Vertical Red Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 left-12 w-px bg-rose-300/60"
          />

          <div className="relative px-6 py-10 sm:pl-20 sm:pr-12 sm:py-14">
            {/* Paper Header */}
            <header className="border-b border-stone-300/80 pb-6 mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-stone-500">
                  Garry Digital 360 · Field Note
                </p>
                <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                  360° Virtual Tours: Fayde &amp; Working Guide
                </h2>
              </div>
              <a
                href={GARRY_MAPS_360_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-blue-700 hover:text-blue-900 underline underline-offset-4"
              >
                <span>Google Maps Verified</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </header>

            {/* Part A: Benefits */}
            <div className="mb-10">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-blue-800 mb-5">
                I. Business Ke Liye 360° Ke Fayde (Benefits)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {BENEFITS.map((b) => (
                  <div key={b.num} className="space-y-1.5">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-xs font-semibold text-blue-700">
                        {b.num}.
                      </span>
                      <h4 className="font-semibold text-base text-slate-900">
                        {b.title}
                      </h4>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed pl-6">
                      {b.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Part B: How It Works */}
            <div className="pt-8 border-t border-stone-300/80">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-blue-800 mb-5">
                II. 360° Tour Kaise Kaam Karta Hai (How It Works)
              </h3>
              <div className="space-y-4">
                {WORKFLOW_STEPS.map((s) => (
                  <div
                    key={s.step}
                    className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                  >
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-stone-500 shrink-0 w-20">
                      {s.step}
                    </span>
                    <div>
                      <span className="font-semibold text-slate-900">{s.title} — </span>
                      <span className="text-sm text-slate-700 leading-relaxed">{s.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Paper Sign-off */}
            <footer className="mt-10 pt-5 border-t border-stone-300/80 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-500 font-mono">
              <span>GARRY DIGITAL 360 · MEERUT &amp; PAN-INDIA</span>
              <a
                href="/contact#contact-form"
                className="font-semibold text-slate-900 hover:text-blue-700 underline underline-offset-4"
              >
                Book a 360° Camera Shoot →
              </a>
            </footer>
          </div>
        </article>
      </section>
    </div>
  );
}
