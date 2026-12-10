"use client";

import React from "react";
import { Star } from "lucide-react";

export interface ScrollerReviewItem {
  id: string;
  question: string;
  answer: string;
  meta?: string;
  href?: string;
}

export interface ScrollerRow {
  id: string;
  speed?: string;
  direction?: "left" | "right";
  faqItems: ScrollerReviewItem[];
}

export interface FaqSectionData {
  mainTitle: string;
  mainSubtitle: string;
  rows: ScrollerRow[];
}

/**
 * FaqCard
 * Reusable card for a single review / FAQ item.
 */
export const FaqCard = ({
  question,
  answer,
  meta,
  href,
  tilt = "left",
}: {
  question: string;
  answer: string;
  meta?: string;
  href?: string;
  tilt?: "left" | "right";
}) => {
  const tiltClass = tilt === "left" ? "-rotate-1 hover:rotate-0" : "rotate-1 hover:rotate-0";
  return (
    <div
      className={`flex flex-col justify-between gap-2.5 px-5 py-4 bg-white/25 hover:bg-white/40 backdrop-blur-2xl border border-white/60 rounded-2xl shadow-[0_8px_28px_-10px_rgba(15,23,42,0.08),inset_0_1px_0_0_rgba(255,255,255,0.7)] w-72 sm:w-80 flex-shrink-0 faq-card transition-all duration-300 ${tiltClass}`}
      style={{ WebkitBackdropFilter: "blur(20px)" }}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
            ))}
          </div>
          {meta ? (
            <span className="text-[10.5px] font-mono text-slate-600">{meta}</span>
          ) : null}
        </div>
        <p className="text-[13px] text-slate-800 leading-snug faq-answer line-clamp-3">
          &ldquo;{answer}&rdquo;
        </p>
      </div>

      <div className="pt-2 border-t border-slate-900/[0.08] flex items-center justify-between gap-2">
        <h3 className="text-xs font-semibold text-slate-900 faq-title truncate">
          {question}
        </h3>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10.5px] font-medium text-blue-700 hover:underline shrink-0"
          >
            Maps
          </a>
        ) : null}
      </div>
    </div>
  );
};

/**
 * HorizontalScroller
 * Wraps children and creates a seamless horizontal looping animation.
 */
export const HorizontalScroller = ({
  children,
  speed = "40s",
  direction = "left",
}: {
  children: React.ReactNode;
  speed?: string;
  direction?: "left" | "right";
}) => {
  const animationClass =
    direction === "right" ? "animate-scroll-horizontal-reverse" : "animate-scroll-horizontal";

  const style = { "--scroll-duration": speed } as React.CSSProperties;

  return (
    <div className="w-full overflow-hidden group relative scroller-mask py-2">
      <div className={`flex w-max ${animationClass}`} style={style}>
        <div className="flex items-stretch justify-center flex-shrink-0 gap-6 px-3">
          {children}
        </div>
        {/* duplicate for seamless loop */}
        <div
          className="flex items-stretch justify-center flex-shrink-0 gap-6 px-3"
          aria-hidden="true"
        >
          {children}
        </div>
      </div>
    </div>
  );
};

/**
 * FaqSection
 * Assembles title, subtitle, and multiple horizontal rows.
 */
const FaqSection = ({ data }: { data: FaqSectionData }) => {
  return (
    <div className="relative flex flex-col items-center gap-10 py-10 w-full max-w-7xl mx-auto">
      <div className="flex flex-col items-center gap-4 text-center z-10 max-w-2xl px-4">
        <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-slate-500">
          Verified Google Maps Reviews
        </p>
        <h2
          className="font-sans text-3xl sm:text-5xl font-normal tracking-[-0.028em] text-slate-900 leading-tight"
          style={{ opacity: 0, animation: "fadeInUp 0.7s ease-out 0.15s forwards" }}
        >
          {data.mainTitle}
        </h2>
        <p
          className="text-sm sm:text-base text-slate-600"
          style={{ opacity: 0, animation: "fadeInUp 0.7s ease-out 0.3s forwards" }}
        >
          {data.mainSubtitle}
        </p>
      </div>

      <div className="flex flex-col gap-6 z-10 w-full">
        {data.rows.map((row) => (
          <HorizontalScroller key={row.id} speed={row.speed} direction={row.direction}>
            {row.faqItems.map((item, idx) => (
              <FaqCard
                key={item.id}
                question={item.question}
                answer={item.answer}
                meta={item.meta}
                href={item.href}
                tilt={idx % 2 === 0 ? "left" : "right"}
              />
            ))}
          </HorizontalScroller>
        ))}
      </div>
    </div>
  );
};

export default FaqSection;
