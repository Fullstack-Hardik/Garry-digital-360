"use client";

import * as React from "react";
import Navbar from "@/components/navbar";
import { TiltedGridHero } from "@/components/ui/tilted-grid-hero";
import SplitPhotoSlider from "@/components/ui/split-photo-slider";
import GridFeatureCardsSection from "@/components/ui/grid-feature-cards-section";
import InkOrbitFeatures from "@/components/ui/ink-orbit-features";
import MeadowRiseFooter from "@/components/ui/meadow-rise-footer";
import FlexCarousel from "@/components/ui/FlexCarousel";
import TechMarquee from "@/components/ui/tech-marquee";
import TechText from "@/components/ui/TechText";
import Aurora from "@/components/ui/Aurora";

const CDN = "https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev";

// Expanded rich set of alternating artwork, portraits, 3D renders and aesthetic gradients from the same CDN
const HERO_IMAGES = [
  {
    src: `${CDN}/stock-images/767d99bb371a54d0d36751e8cecae43c.jpg`,
    alt: "Diver silhouetted inside a sunset seascape",
  },
  {
    src: `${CDN}/gradients/hero_gradient/hero-gradients-01.png`,
    alt: "Soft multi-tone pastel gradient wash",
  },
  {
    src: `${CDN}/stock-images/821d815affa6496c39cbdeeec7a84603.jpg`,
    alt: "Double-exposure portrait blended with city skyline",
  },
  {
    src: `${CDN}/gradients/moon/moon-grade-03.png`,
    alt: "Moon-toned iridescent gradient",
  },
  {
    src: `${CDN}/stock-images/937438c560ada1c83317f2c11b3454b0.jpg`,
    alt: "Motion-blurred profile against deep orange backdrop",
  },
  {
    src: `${CDN}/gradients/shade_shiters/shade-shifters-05.png`,
    alt: "Shifting shade chromatic gradient",
  },
  {
    src: `${CDN}/stock-images/98f89cb9994f5c382ab964062c4039db.jpg`,
    alt: "Figure holding racket dissolving into swirling cloud",
  },
  {
    src: `${CDN}/gradients/shade_shiters/shade-shifters-09.png`,
    alt: "Prismatic shifting gradient",
  },
  {
    src: `${CDN}/stock-images/ddcbee38be8b7274e19e132d7ab35b53.jpg`,
    alt: "Hand gesture with cutout of bird flying through fingers",
  },
  {
    src: `${CDN}/gradients/moon/moon-grade-06.png`,
    alt: "Ethereal luminous gradient",
  },
  {
    src: `${CDN}/gradients/hero_gradient/hero-gradients-02.png`,
    alt: "Soft cyber azure gradient",
  },
  {
    src: `${CDN}/stock-images/767d99bb371a54d0d36751e8cecae43c.jpg`,
    alt: "Atmospheric landscape photograph",
  },
  {
    src: `${CDN}/gradients/moon/moon-grade-01.png`,
    alt: "Cosmic smooth gradient blend",
  },
  {
    src: `${CDN}/stock-images/821d815affa6496c39cbdeeec7a84603.jpg`,
    alt: "Urban portrait reflection",
  },
  {
    src: `${CDN}/gradients/shade_shiters/shade-shifters-02.png`,
    alt: "Vibrant spectrum shift",
  },
  {
    src: `${CDN}/stock-images/98f89cb9994f5c382ab964062c4039db.jpg`,
    alt: "Abstract colorful dynamic movement",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-white text-slate-900 overflow-x-clip">
      {/* FIXED TOP RAINBOW AURORA BACKGROUND */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 w-full h-[540px] sm:h-[640px] pointer-events-none z-0 overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 90% 60% at 15% 10%, rgba(109, 40, 217, 0.26), transparent 60%), radial-gradient(ellipse 80% 55% at 50% 6%, rgba(34, 197, 94, 0.22), transparent 60%), radial-gradient(ellipse 85% 60% at 88% 12%, rgba(236, 72, 153, 0.24), transparent 60%)",
        }}
      >
        <Aurora
          colorStops={["#6d28d9", "#06b6d4", "#22c55e", "#f59e0b", "#ec4899"]}
          amplitude={2.2}
          blend={0.9}
          height={0.72}
          speed={0.45}
          glow={1.3}
          scale={0.95}
          brightness={1.2}
          opacity={0.95}
          lightMode={true}
          direction="top"
          intro={false}
          mouseInteraction={true}
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white pointer-events-none" />
      </div>

      {/* FOREGROUND CONTENT */}
      <div className="relative z-10">
        {/* 1. Transparent Navbar with requested links & service hover menu */}
        <Navbar />

        {/* 2. SECTION 1: HERO SECTION */}
        <section className="relative overflow-hidden px-4 pt-2 pb-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <TiltedGridHero
              images={HERO_IMAGES}
              speed={3.2}
              tileHeight={27}
              aspectRatio={16 / 9}
              gap={7}
              axis={45}
              curve={65}
              fade={14}
              className="h-[580px] w-full rounded-2xl bg-transparent"
            >
              {/* Overlay with Garry Digital 360 top header and water-drop glassmorphism Contact button at bottom */}
              <div className="relative z-10 flex h-full flex-col items-center justify-between pt-5 pb-6 px-4 text-center pointer-events-auto">
                {/* Heading & Italic Subtitle */}
                <div className="flex flex-col items-center max-w-4xl mx-auto">
                  {/* High-impact Garry Digital 360 typography with exact linear gradient */}
                  <h1
                    className="font-asimovian text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight select-none drop-shadow-sm pb-1"
                    style={{
                      backgroundColor: "#020024",
                      backgroundImage:
                        "linear-gradient(90deg, rgba(2, 0, 36, 1) 0%, rgba(9, 9, 121, 1) 46%, rgba(3, 105, 161, 1) 96%)",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      color: "transparent",
                      display: "inline-block",
                    }}
                  >
                    Garry Digital 360
                  </h1>

                  {/* Elegant Italic Subtitle */}
                  <p className="mt-2 font-serif italic text-lg sm:text-xl md:text-2xl text-slate-700 tracking-wide drop-shadow-sm">
                    let&apos;s grow your business
                  </p>
                </div>

                {/* Classic Glassmorphic "Water-Drop" Contact Button */}
                <div className="mt-auto pt-4">
                  <a
                    href="#contact"
                    className="group relative inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-sm font-semibold tracking-wide text-slate-900 transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden backdrop-blur-2xl bg-white/35 border border-white/70 shadow-[0_10px_35px_-5px_rgba(31,38,135,0.22),inset_0_2px_4px_0_rgba(255,255,255,0.85),inset_0_-2px_4px_0_rgba(0,0,0,0.06)] hover:bg-white/50 hover:shadow-[0_14px_45px_-4px_rgba(59,130,246,0.3),inset_0_3px_6px_0_rgba(255,255,255,0.95)]"
                    style={{
                      WebkitBackdropFilter: "blur(20px)",
                    }}
                  >
                    {/* Water drop surface highlight sheen */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 top-1 h-[45%] rounded-full bg-gradient-to-b from-white/80 to-transparent pointer-events-none opacity-90 transition-opacity group-hover:opacity-100"
                    />

                    {/* Water droplet specular dot */}
                    <span
                      aria-hidden="true"
                      className="absolute top-2 left-5 w-2 h-1 rounded-full bg-white/95 blur-[0.5px] pointer-events-none"
                    />

                    <span className="relative z-10 font-medium">Contact Us</span>
                    <span className="relative z-10 flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <svg
                      className="relative z-10 w-4 h-4 text-slate-700 transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </TiltedGridHero>
          </div>
        </section>

        {/* TECH STACK MARQUEE (ABOVE OUR SERVICES) */}
        <TechMarquee />

        {/* 3. SECTION 2: SERVICES SHOWCASE (SPLIT PHOTO SLIDER WITH CHROMATIC SHADERS) */}
        <section id="services" className="relative pt-12 md:pt-16 pb-0 mb-0 bg-gradient-to-b from-white to-purple-50/20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pb-6 md:pb-8">
            <span className="inline-block rounded-full bg-purple-50 px-3.5 py-1 text-xs font-semibold tracking-wide text-purple-700 ring-1 ring-purple-700/10 mb-2">
              Capabilities & Offerings
            </span>
            <h2 className="font-changa text-4xl font-normal tracking-wide text-slate-900 md:text-6xl drop-shadow-sm">
              Our Services
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base max-w-2xl mx-auto">
              End-to-end digital engineering and growth solutions crafted with precision, aesthetic excellence, and unmatched performance.
            </p>
          </div>
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-6">
            <SplitPhotoSlider
              accent="#8b5cf6"
              ctaLabel="Explore Service"
              height="min(620px, 78svh)"
              scrollPerSlide={0.75}
              loop={false}
            />
          </div>
        </section>

        {/* 4. SECTION 3: SKILLS & WORKFLOW GRID (GRID FEATURE CARDS) */}
        <GridFeatureCardsSection />

        {/* 5. SECTION 4: WORK & PRODUCTIVITY GROWTH (INK-ORBIT-FEATURES) */}
        <section id="growth" className="relative py-4">
          <div className="mx-auto max-w-full px-2 sm:px-4 md:px-6">
            <InkOrbitFeatures
              theme="light"
              brand="Garry Digital 360"
              tag="Performance & Growth"
              title="Scaling Productivity & High Client Returns"
              collaboration={{
                title: "Client Retention & High Satisfaction",
                description: "Over 95% client satisfaction rate with fast turnarounds, transparent workflows, and dedicated partnership support.",
              }}
              reports={{
                title: "Rapid Execution & Project Output",
                description: "Substantial year-over-year growth in shipped applications, custom software platforms, and marketing campaigns.",
              }}
              integrations={{
                title: "Full-Stack Integrations Hub",
                description: "Seamlessly connecting web development, custom software, 360° virtual tours, and growth marketing.",
                tools: ["Web Dev", "Softwares", "Virtual Tour", "Marketing"],
              }}
              insights={{
                title: "Continuous Productivity Rise",
                description: "Quarterly performance and efficiency indicators demonstrating continuous upward scalability.",
                values: [22, 26, 24, 31, 29, 36, 34, 41, 39, 47, 52, 58],
                forecastFrom: 8,
              }}
            />
          </div>
        </section>

        {/* 6. VISUAL GALLERY SHOWCASE: FLEX CAROUSEL (BEFORE FOOTER) */}
        <section aria-label="Visual Showcase" className="relative py-12 md:py-16">
          <div className="mx-auto max-w-full px-2 sm:px-4 md:px-6">
            <div className="relative w-full h-[540px] sm:h-[600px]">
              <FlexCarousel
                preset="liquid"
                intro="rise"
                cardHeight={0.5}
                gap={12}
                squeeze={0.2}
                focusOnClick
                captions
                autoplay={true}
                interval={3}
                captureWheel={false}
              />
            </div>
          </div>
        </section>

        {/* 7. FOOTER: MEADOW RISE FOOTER */}
        <div id="contact" className="w-full">
          <MeadowRiseFooter
            name="Garry Digital 360"
            heading="Transform your startup with *360° digital scale* today."
            subheading="Custom websites, scalable software, 8K 360° virtual tours, technical SEO, and high-converting video & ad campaigns."
            cta={{ label: "Contact Us", href: "/contact#contact-form" }}
            tagline="Garry Digital 360 — Accelerating brands through high-impact software and marketing engineering."
            placeholder="Enter your email"
            socialTitle="Connect"
            preset="golden"
          />
        </div>
      </div>
    </div>
  );
}
