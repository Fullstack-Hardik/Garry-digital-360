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
import VektorLabGallery from "@/components/ui/image-gallery";
import { ExternalLink, MapPin } from "lucide-react";

interface Google360Tour {
  id: string;
  title: string;
  location: string;
  embedUrl: string;
  mapsUrl: string;
}

const GOOGLE_360_TOURS: Google360Tour[] = [
  {
    id: "nagasver-mandir",
    title: "Nagasver Mandir",
    location: "Meerut, Uttar Pradesh · 360° Street View",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!4v1700000000000!6m8!1m7!1sCIABIhDxNsG-VCIUFUt6tV9OTsad!2m2!1d29.0729732!2d77.7161184!3f359.89!4f0.11!5f0.75",
    mapsUrl:
      "https://www.google.com/maps/place/Nagasver+Mandir/@29.0729627,77.7161452,3a,75y,359.89h,90.11t/data=!3m8!1e1!3m6!1sCIABIhDxNsG-VCIUFUt6tV9OTsad!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgpms-cs-s%2FAFfmt2YtCwpglFCZJFLm9ncndGEILuEX4fbTxVh5DuqK85RK_AB12hllnrPPiKOuHP3ZoPxWxU9AIR7gnPNiImhB8iWcb6xj9crltv5phEorXeozERkUhqPsVuZFjYnIjl0TmYqD4t3rZTWqqkq3%3Dw900-h600-k-no-pi-0.10999999999999943-ya1.9499975585937932-ro0-fo100!7i8000!8i4000!4m7!3m6!1s0x390c6fb0c9096a41:0x9010ec1e1c0edec8!8m2!3d29.0729732!4d77.7161184!10e5!16s%2Fg%2F11gcjbldtn?entry=ttu",
  },
  {
    id: "nirvana-river-resort",
    title: "Nirvana River Resort",
    location: "Rishikesh, Uttarakhand · 360° Hospitality Tour",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!4v1700000000001!6m8!1m7!1sCIHM0ogKEICAgIC4yoOHWA!2m2!1d30.0584839!2d78.4203135!3f337.99!4f10.8!5f0.75",
    mapsUrl:
      "https://www.google.com/maps/place/Nirvana+River+Resort/@30.0584703,78.4202943,515a,75y,337.99h,100.8t/data=!3m8!1e1!3m6!1sCIHM0ogKEICAgIC4yoOHWA!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgpms-cs-s%2FAM4Q-U-El8aAv1gOWo6TnfvLzoBFVoZ1CC9nsZm8MOfCjktvVtZsbJau7VFhb5Wl7CgZFOTaudkjAaZscAFVylYCZOh-R2P6hZbfO4y5el_0GORYZxBkee_roB9Jbga674mpcX3zqXo%3Dw900-h600-k-no-pi-10.79807990248868-ya308.11119143194395-ro0-fo100!7i13312!8i6656!4m10!3m9!1s0x39091307baf9794d:0x6e593becbe530d7c!5m2!4m1!1i2!8m2!3d30.0584839!4d78.4203135!10e5!16s%2Fg%2F11csq_8dd0?entry=ttu",
  },
  {
    id: "the-yoga-institute",
    title: "The Yoga Institute",
    location: "Mumbai, Maharashtra · 360° Campus Tour",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!4v1700000000002!6m8!1m7!1sFZMM2cQaH9EAAARBY96OOQ!2m2!1d19.0850585!2d72.8434119!3f37.49!4f1.76!5f0.75",
    mapsUrl:
      "https://www.google.com/maps/place/The+Yoga+Institute/@19.085246,72.8434061,2a,75y,37.49h,91.76t/data=!3m7!1e1!3m5!1sFZMM2cQaH9EAAARBY96OOQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.googleapis.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-1.759834333013572%26panoid%3DFZMM2cQaH9EAAARBY96OOQ%26yaw%3D37.491148228386734!7i13312!8i6656!4m7!3m6!1s0x3be7c9a916aaaaab:0xb1b1dcb9c91cb9a!8m2!3d19.0850585!4d72.8434119!10e5!16s%2Fg%2F1ptxr83ld?entry=ttu",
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
  const [selectedIdx, setSelectedIdx] = useState(0);
  const reduced = useReducedMotion();

  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start 0.85", "end 0.35"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 75, damping: 24, mass: 0.45 });
  const activeProgress = reduced ? scrollYProgress : smoothProgress;
  const words = HOW_360_TEXT.split(" ");

  const activeTour = GOOGLE_360_TOURS[selectedIdx];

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

      {/* 2. REAL GOOGLE MAPS 360° STREET VIEW SHOWCASE */}
      <section aria-label="Google Maps 360 Virtual Tours" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-sky-300 mb-2">
            Live Google Street View 360°
          </p>
          <h1 className="font-sans text-3xl sm:text-5xl font-normal tracking-[-0.028em] text-white">
            Explore Our 360° Map Tours
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Select any location below to look around in full 360° directly inside Google Maps.
          </p>
        </div>

        {/* Location Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {GOOGLE_360_TOURS.map((tour, idx) => {
            const active = idx === selectedIdx;
            return (
              <div
                key={tour.id}
                onClick={() => setSelectedIdx(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedIdx(idx);
                  }
                }}
                className={`group cursor-pointer rounded-2xl p-5 backdrop-blur-2xl border transition-all duration-300 ${
                  active
                    ? "bg-white/15 border-sky-300/60 shadow-[0_14px_40px_-12px_rgba(56,189,248,0.4)]"
                    : "bg-white/[0.06] hover:bg-white/[0.11] border-white/15"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-sky-300 mb-1">
                      <MapPin className="h-3.5 w-3.5 text-red-400" />
                      <span>0{idx + 1}</span>
                    </div>
                    <h2 className="text-lg font-semibold text-white">{tour.title}</h2>
                    <p className="text-xs text-slate-300 mt-1">{tour.location}</p>
                  </div>
                  <a
                    href={tour.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Open ${tour.title} in Google Maps`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive 360° Street View Iframe */}
        <div className="rounded-3xl bg-slate-950/65 backdrop-blur-2xl border border-white/15 p-3 sm:p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.75)]">
          <div className="relative w-full h-[440px] sm:h-[540px] md:h-[580px] rounded-2xl overflow-hidden bg-slate-900 border border-white/10">
            <iframe
              key={activeTour.id}
              src={activeTour.embedUrl}
              title={activeTour.title}
              className="h-full w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* 3. WHITE THIN FONT SCROLL-TO-BOLD: HOW 360° WORKS */}
      <section ref={scrollRef} aria-label="How 360 Works" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-4">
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
    </div>
  );
}
