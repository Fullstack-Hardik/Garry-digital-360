"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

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
  const boldOpacity = useTransform(progress, range, [0, 1]);

  return (
    <span className="relative inline-block mr-[0.26em]">
      {/* Invisible bold spacer prevents layout reflow when bolding */}
      <span className="font-bold invisible select-none" aria-hidden="true">
        {word}
      </span>
      {/* Muted thin base word */}
      <span className="absolute inset-0 font-light text-slate-400/75" aria-hidden="true">
        {word}
      </span>
      {/* Scroll-activated bold high-contrast word */}
      <motion.span
        style={{ opacity: boldOpacity }}
        className="absolute inset-0 font-bold text-slate-900"
      >
        {word}
      </motion.span>
    </span>
  );
}

function ScrollWordHighlight() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.82", "end 0.42"],
  });

  const words = SCROLL_STATEMENT.split(" ");

  return (
    <section
      ref={containerRef}
      aria-label="Our Philosophy"
      className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
    >
      <div className="rounded-3xl bg-white/45 backdrop-blur-2xl border border-white/85 p-7 sm:p-12 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.08),inset_0_1px_0_0_rgba(255,255,255,0.95)]">
        <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-blue-700/80 mb-5">
          Scroll to Read · Our Promise
        </p>
        <p className="text-2xl sm:text-4xl md:text-[2.6rem] leading-[1.32] tracking-tight">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = Math.min(1, start + 1 / words.length);
            return (
              <ScrollWord
                key={`${word}-${i}`}
                word={word}
                progress={scrollYProgress}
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

  return (
    <div className="pt-4 pb-16">
      {/* HERO HEADER */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center pt-8 pb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 backdrop-blur-md px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-700 ring-1 ring-slate-900/10 mb-3 shadow-sm">
          <HelpCircle className="h-3.5 w-3.5 text-blue-600" />
          Clear Answers &amp; Process
        </span>
        <h1 className="font-changa text-4xl sm:text-5xl md:text-6xl font-normal tracking-wide text-slate-900 drop-shadow-sm">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
          Everything you need to know about our working process, live demos, 360° virtual tours, SEO timelines, and ongoing maintenance.
        </p>
      </section>

      {/* WORD-BY-WORD SCROLL BOLDING SECTION */}
      <ScrollWordHighlight />

      {/* GLASSMORPHIC FAQ ACCORDION */}
      <section aria-label="FAQ List" className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pb-10">
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-2xl bg-white/55 hover:bg-white/75 backdrop-blur-2xl border border-white/85 shadow-[0_8px_30px_-10px_rgba(15,23,42,0.07),inset_0_1px_0_0_rgba(255,255,255,0.95)] transition-colors overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                >
                  <div>
                    <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-blue-700/80 mb-1">
                      {item.tag}
                    </span>
                    <h2 className="text-base sm:text-lg font-semibold text-slate-900">
                      {item.question}
                    </h2>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-blue-600" : ""
                    }`}
                  />
                </button>

                {isOpen ? (
                  <div className="px-5 sm:px-6 pb-6 pt-0 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-900/5">
                    <p className="pt-4">{item.answer}</p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
