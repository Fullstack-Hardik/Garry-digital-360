"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { FlipGallery, type FlipItem } from "@/components/ui/flip-gallery";
import { Compass, ExternalLink, MapPin } from "lucide-react";

const GARRY_MAPS_360_URL = "https://www.google.com/maps/contrib/114697178034099929558";

const TOUR_GALLERY_ITEMS: FlipItem[] = [
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85",
    alt: "Luxury hotel & resort architectural exterior with pool",
    title: "Hospitality & Resorts 360°",
    note: "8K HDR walkthroughs for hotels, resorts & banquet venues on Google Maps.",
  },
  {
    src: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=85",
    alt: "Modern glass showroom & real estate property interior",
    title: "Showrooms & Real Estate 360°",
    note: "Interactive spatial tours that let buyers explore every floor before visiting.",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85",
    alt: "Fine dining restaurant ambient interior",
    title: "Restaurants & Cafés 360°",
    note: "Showcase table ambiance and private dining spaces directly on Google Street View.",
  },
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85",
    alt: "Modern fitness studio and gym interior",
    title: "Gyms, Clinics & Studios 360°",
    note: "Build instant walk-in confidence with crystal-clear panoramic interiors.",
  },
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
    alt: "Contemporary corporate office and school campus workspace",
    title: "Offices & Campuses 360°",
    note: "Multi-room 360° navigation nodes embedded smoothly into your website.",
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
    detail: "Published to Google Street View and delivered as a fast, responsive embed for your website.",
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
  const reduced = useReducedMotion();

  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start 0.85", "end 0.35"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 75, damping: 24, mass: 0.45 });
  const activeProgress = reduced ? scrollYProgress : smoothProgress;
  const words = HOW_360_TEXT.split(" ");

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-24 space-y-20">
      {/* 1. HEADER + GOOGLE MAPS 360° LINK + FLIP GALLERY SHOWCASE */}
      <section aria-label="360 Virtual Tours Showcase">
        <div className="text-center max-w-3xl mx-auto mb-10 pt-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1 text-xs font-medium tracking-wide text-sky-200 mb-4">
            <Compass className="h-3.5 w-3.5 text-sky-300" />
            Google Street View &amp; 360° Virtual Tours
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] leading-[1.06] text-white">
            Explore Spaces in 360°
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Interactive 360° virtual tours captured in 8K HDR and published directly to Google Maps and your website.
          </p>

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

        {/* Flip Gallery for 360° Tours */}
        <div className="rounded-3xl bg-slate-950/60 backdrop-blur-2xl border border-white/15 p-4 sm:p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.75)]">
          <FlipGallery items={TOUR_GALLERY_ITEMS} interval={4.5} duration={0.9} />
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
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 left-12 w-px bg-rose-300/60"
          />

          <div className="relative px-6 py-10 sm:pl-20 sm:pr-12 sm:py-14">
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
