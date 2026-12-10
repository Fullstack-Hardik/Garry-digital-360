"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import VektorLabGallery from "@/components/ui/image-gallery";

interface Google360Tour {
  id: string;
  title: string;
  location: string;
  embedUrl: string;
}

const GOOGLE_360_TOURS: Google360Tour[] = [
  {
    id: "nagasver-mandir",
    title: "Nagasver Mandir",
    location: "Meerut, Uttar Pradesh · 360° Street View",
    embedUrl:
      "https://maps.google.com/maps?layer=c&panoid=CIABIhDxNsG-VCIUFUt6tV9OTsad&cbll=29.0729732,77.7161184&cbp=12,359.89,0,0,0&output=svembed",
  },
  {
    id: "nirvana-river-resort",
    title: "Nirvana River Resort",
    location: "Rishikesh, Uttarakhand · 360° Hospitality Tour",
    embedUrl:
      "https://maps.google.com/maps?layer=c&panoid=CIHM0ogKEICAgIC4yoOHWA&cbll=30.0584839,78.4203135&cbp=12,337.99,0,0,-10.8&output=svembed",
  },
  {
    id: "the-yoga-institute",
    title: "The Yoga Institute",
    location: "Mumbai, Maharashtra · 360° Campus Tour",
    embedUrl:
      "https://maps.google.com/maps?layer=c&panoid=FZMM2cQaH9EAAARBY96OOQ&cbll=19.0850585,72.8434119&cbp=12,37.49,0,0,-1.76&output=svembed",
  },
];

const HOW_360_TEXT =
  "We capture your real physical space with 8K HDR 360° cameras, stitch every angle seamlessly without blind spots, embed interactive hotspots, and publish directly to Google Maps and your website so customers walk inside before they ever visit.";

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
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start 0.85", "end 0.35"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 75, damping: 24, mass: 0.45 });
  const activeProgress = reduced ? scrollYProgress : smoothProgress;
  const words = HOW_360_TEXT.split(" ");

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % GOOGLE_360_TOURS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  const getOffset = (idx: number) => {
    const diff = (idx - activeIndex + GOOGLE_360_TOURS.length) % GOOGLE_360_TOURS.length;
    if (diff === 0) return 0;
    if (diff === 1) return 1;
    return -1;
  };

  return (
    <div className="pb-20 space-y-20">
      {/* 1. AUTO-MOVING VEKTOR GALLERY HERO */}
      <section aria-label="360 Showcase Hero" className="w-full">
        <VektorLabGallery
          brandName="GARRY DIGITAL 360"
          studioCode="360°"
          initialPalette="BLUE"
          autoMove={true}
        />
      </section>

      {/* 2. CLEAN 3-CARD ROTATING GOOGLE MAPS 360° CAROUSEL */}
      <section
        aria-label="Google Maps 360 Virtual Tours"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h1 className="font-sans text-3xl sm:text-5xl font-normal tracking-[-0.028em] text-white">
            Explore Our 360° Map Tours
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Drag inside any panorama to look around, or select a space to bring it forward.
          </p>
        </div>

        {/* 3-Card Rotating Stage (Desktop) & Clean Stack (Mobile) */}
        <div className="relative mx-auto h-[480px] sm:h-[540px] md:h-[560px] w-full max-w-6xl hidden md:flex items-center justify-center overflow-visible">
          {GOOGLE_360_TOURS.map((tour, idx) => {
            const offset = getOffset(idx);
            const isCenter = offset === 0;

            return (
              <motion.div
                key={tour.id}
                onClick={() => {
                  if (!isCenter) setActiveIndex(idx);
                }}
                animate={{
                  x: offset * 330,
                  scale: isCenter ? 1 : 0.8,
                  opacity: isCenter ? 1 : 0.52,
                  rotateY: offset * -10,
                  zIndex: isCenter ? 20 : 10,
                }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformPerspective: 1200 }}
                className={`absolute w-[68%] max-w-[740px] rounded-3xl overflow-hidden bg-slate-950 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)] ${
                  isCenter ? "cursor-default" : "cursor-pointer hover:opacity-80"
                }`}
              >
                <div className="relative h-[430px] w-full bg-slate-900">
                  <iframe
                    src={tour.embedUrl}
                    title={tour.title}
                    className={`h-full w-full border-0 ${isCenter ? "pointer-events-auto" : "pointer-events-none"}`}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="px-6 py-4 bg-slate-950/90 backdrop-blur-md">
                  <h2 className="text-lg font-medium text-white tracking-tight">{tour.title}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">{tour.location}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile View: 3 Clean Stacked Interactive Iframes */}
        <div className="grid grid-cols-1 gap-6 md:hidden">
          {GOOGLE_360_TOURS.map((tour) => (
            <div
              key={tour.id}
              className="rounded-3xl overflow-hidden bg-slate-950 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)]"
            >
              <div className="relative h-[320px] w-full bg-slate-900">
                <iframe
                  src={tour.embedUrl}
                  title={tour.title}
                  className="h-full w-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="px-5 py-4 bg-slate-950/90">
                <h2 className="text-base font-medium text-white">{tour.title}</h2>
                <p className="text-xs text-slate-400 mt-0.5">{tour.location}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Subtle Minimal Dot Switcher */}
        <div className="hidden md:flex items-center justify-center gap-2.5 mt-4">
          {GOOGLE_360_TOURS.map((tour, idx) => (
            <button
              key={tour.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show ${tour.title}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex ? "w-8 bg-white" : "w-2 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 3. WHITE THIN FONT SCROLL-TO-BOLD: HOW 360° WORKS */}
      <section ref={scrollRef} aria-label="How 360 Works" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-4">
        <div className="px-4 py-8 sm:px-8 sm:py-12">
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
    </div>
  );
}
