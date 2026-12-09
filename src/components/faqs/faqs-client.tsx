"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
  tag: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    tag: "Process & Demo",
    question: "How does Garry Digital 360 start a new website or software project?",
    answer:
      "We always understand your business, audience, and budget first. Before full production begins, we build and present a clear working demo so you can verify the design quality and direction with zero guesswork.",
  },
  {
    tag: "360° Virtual Tours",
    question: "How do 360° Virtual Tour camera shoots work for showrooms, hotels, or clinics?",
    answer:
      "Our team captures your physical space using high-resolution 8K HDR 360° cameras, edits every panorama cleanly, and publishes an interactive walkthrough directly to Google Street View, Google Maps, and your website.",
  },
  {
    tag: "Technology & Quality",
    question: "What technologies do you use, and how do you avoid shortcuts?",
    answer:
      "We build on modern Next.js, React, TypeScript, and Tailwind CSS with SEO-first semantic structure, fast Core Web Vitals, and clean backend APIs—zero jugaad, zero fake content, and zero bloated templates.",
  },
  {
    tag: "SEO & Growth",
    question: "How long does SEO take to show real ranking improvements?",
    answer:
      "Technical SEO fixes, Core Web Vitals optimization, and Google Business Profile 360° updates start showing improved indexing and local visibility within weeks, while competitive keyword rankings compound over 2 to 4 months.",
  },
  {
    tag: "Pricing & Support",
    question: "Are your plans budget-friendly, and do you provide ongoing maintenance?",
    answer:
      "Yes. We structure transparent, milestone-based pricing suited for growing startups and SMEs, backed by reliable post-launch service, security updates, and ongoing maintenance.",
  },
  {
    tag: "Marketing & Video",
    question: "Can you handle reels video editing and Meta/Google Ads alongside our website?",
    answer:
      "Yes—we offer complete 360° digital growth: cinematic short-form video ads, performance campaigns on Google and Meta, and conversion-focused landing pages engineered to maximize ROI.",
  },
];

const SCROLL_STATEMENT =
  "We understand your business first, show a working demo next, and build with zero shortcuts — clean Next.js code, SEO authority, and 8K 360° presence designed to earn lasting trust.";

function ScrollWord({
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
    <span className="relative inline-block mr-[0.25em]">
      {/* Invisible semi-bold spacer keeps line wrapping completely stable */}
      <span className="font-semibold invisible select-none" aria-hidden="true">
        {word}
      </span>
      {/* Thin, delicate muted editorial base */}
      <span
        className="absolute inset-0 font-light text-slate-400/55 transition-colors"
        aria-hidden="true"
      >
        {word}
      </span>
      {/* Smoothly inked bold layer revealed on scroll */}
      <motion.span
        style={{ opacity }}
        className="absolute inset-0 font-semibold text-slate-900 will-change-[opacity]"
      >
        {word}
      </motion.span>
    </span>
  );
}

function ScrollWordHighlight() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.35"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 24,
    mass: 0.45,
  });

  const activeProgress = reduced ? scrollYProgress : smoothProgress;
  const words = SCROLL_STATEMENT.split(" ");

  return (
    <section
      ref={containerRef}
      aria-label="Our Philosophy"
      className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20"
    >
      <div className="rounded-[2rem] bg-white/40 backdrop-blur-2xl border border-white/80 px-7 py-10 sm:px-14 sm:py-16 shadow-[0_20px_60px_-18px_rgba(15,23,42,0.07),inset_0_1px_0_0_rgba(255,255,255,0.95)]">
        <p className="text-[10.5px] font-mono uppercase tracking-[0.24em] text-slate-500 mb-6">
          Scroll to Read — Our Promise
        </p>
        <p className="font-editorial text-[1.85rem] sm:text-[2.65rem] md:text-[3.05rem] leading-[1.24] tracking-[-0.015em] font-light">
          {words.map((word, i) => {
            const start = (i / words.length) * 0.82;
            const end = Math.min(1, start + 0.18);
            return (
              <ScrollWord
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
  );
}

export function FaqsClient() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <div className="pt-6 pb-20">
      {/* HERO HEADER */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center pt-6 pb-2">
        <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-slate-500 mb-3">
          Clear Answers &amp; Process
        </p>
        <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.028em] leading-[1.08] text-slate-900">
          Frequently Asked Questions
        </h1>
        <p className="mt-4 font-editorial text-xl sm:text-2xl font-light text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Everything you need to know about our working process, live demos, 360° virtual tours, SEO timelines, and ongoing care.
        </p>
      </section>

      {/* ELEGANT THIN EDITORIAL SCROLL-TO-BOLD SECTION */}
      <ScrollWordHighlight />

      {/* SCROLL-REVEALED FAQ CARDS */}
      <section aria-label="FAQ List" className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pb-12">
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={item.question}
                initial={
                  reduced
                    ? { opacity: 1 }
                    : { opacity: 0, y: 26, scale: 0.985, filter: "blur(5px)" }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{
                  duration: 0.65,
                  delay: Math.min(idx * 0.06, 0.28),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`rounded-2xl backdrop-blur-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-white/75 border-white shadow-[0_16px_44px_-14px_rgba(15,23,42,0.1),inset_0_1px_0_0_rgba(255,255,255,0.95)]"
                    : "bg-white/48 hover:bg-white/68 border-white/80 shadow-[0_8px_28px_-10px_rgba(15,23,42,0.06),inset_0_1px_0_0_rgba(255,255,255,0.9)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                >
                  <div>
                    <span className="inline-block text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500 mb-1.5">
                      {item.tag}
                    </span>
                    <h2 className="text-[15.5px] sm:text-[17px] font-medium tracking-[-0.01em] text-slate-900 leading-snug">
                      {item.question}
                    </h2>
                  </div>
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "border-slate-900/15 bg-slate-900 text-white rotate-180"
                        : "border-slate-900/10 bg-white/60 text-slate-500"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-0 text-sm sm:text-[15px] text-slate-600 leading-relaxed border-t border-slate-900/[0.05]">
                        <p className="pt-4">{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
