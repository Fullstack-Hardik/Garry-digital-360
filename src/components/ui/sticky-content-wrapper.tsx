"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// High-definition modern digital & services imagery
const IMAGES = [
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=85",
];

export interface StickyContentLink {
  href?: string;
  text?: string;
  label?: string;
  className?: string;
  target?: string;
  rel?: string;
}

export interface StickyContentItem {
  heading?: string;
  paragraphs?: string[];
  paragraph?: string | string[];
  list?: string[];
  listItems?: string[];
  link?: StickyContentLink;
  href?: string;
  linkText?: string;
  cta?: string;
  image?: string;
  alt?: string;
  imageAlt?: string;
  width?: number;
  height?: number;
}

const defaultItems: StickyContentItem[] = [
  {
    heading: "Next.js Web Platforms",
    paragraph: "Engineered for unmatched speed, fluid responsiveness, and high conversion. Built on modern Next.js App Router architecture.",
    list: ["Sub-second Core Web Vitals", "Edge SSR & ISR Pipelines", "Tailored Component Systems"],
    link: { href: "#contact", text: "Explore Engineering" },
    image: IMAGES[0],
  },
  {
    heading: "Custom SaaS & Systems",
    paragraph: "End-to-end cloud infrastructure, resilient database architectures, and real-time enterprise platforms scaled for growth.",
    list: ["Secure API Gateway & Auth", "Real-Time Event Streams", "Zero-Downtime Infrastructure"],
    link: { href: "#contact", text: "Discover Software" },
    image: IMAGES[1],
  },
  {
    heading: "360° Virtual Reality Tours",
    paragraph: "Proprietary spatial walkthroughs allowing global audiences to immerse themselves in showrooms, venues, and luxury real estate.",
    list: ["Photorealistic 360° Panoramas", "Interactive Dynamic Hotspots", "Google Street View Sync"],
    link: { href: "#contact", text: "Experience 360°" },
    image: IMAGES[2],
  },
  {
    heading: "Data-Driven Performance Growth",
    paragraph: "Precision paid advertising campaigns across Meta and Google, paired with algorithmic CRO funnels to scale your business.",
    list: ["Omnichannel Ad Retargeting", "High-Converting Creative Direction", "Measurable Positive ROAS"],
    link: { href: "#contact", text: "Scale Marketing" },
    image: IMAGES[3],
  },
];

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

const getParagraphs = (item: StickyContentItem) => {
  if (Array.isArray(item.paragraphs)) return item.paragraphs;
  if (Array.isArray(item.paragraph)) return item.paragraph;
  return item.paragraph ? [item.paragraph] : [];
};

const getListItems = (item: StickyContentItem) => {
  if (Array.isArray(item.list)) return item.list;
  if (Array.isArray(item.listItems)) return item.listItems;
  return [];
};

const getLink = (item: StickyContentItem): StickyContentLink | null => {
  if (item.link) return item.link;
  if (item.href) {
    return {
      href: item.href,
      text: item.linkText || item.cta || "Learn more",
    };
  }
  return null;
};

const renderStickyContent = (item: StickyContentItem) => {
  const paragraphs = getParagraphs(item);
  const listItems = getListItems(item);
  const link = getLink(item);

  return (
    <div className="flex h-full w-full flex-col text-slate-900 justify-center">
      {item.heading && (
        <h3 className="font-extrabold tracking-tight text-slate-900">
          {item.heading}
        </h3>
      )}

      {paragraphs.map((paragraph, paragraphIndex) => (
        <p
          key={`paragraph-${paragraphIndex}`}
          className="text-slate-600 leading-relaxed max-w-lg"
        >
          {paragraph}
        </p>
      ))}

      {listItems.length > 0 && (
        <ul className="flex flex-col space-y-2 my-2 text-slate-700">
          {listItems.map((listItem, listIndex) => (
            <li key={`list-${listIndex}`} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-600 shrink-0" />
              <span>{listItem}</span>
            </li>
          ))}
        </ul>
      )}

      {link?.href && (
        <a
          href={link.href}
          className={`group mt-4 inline-flex w-fit items-center gap-2 text-sm sm:text-base font-semibold text-purple-600 no-underline transition-colors hover:text-purple-700 ${
            link.className || ""
          }`}
          target={link.target}
          rel={link.rel || (link.target === "_blank" ? "noreferrer" : undefined)}
        >
          <span className="relative inline-block w-fit after:absolute after:bottom-[-2%] after:left-0 after:h-[1.5px] after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.62,0.05,0.01,0.99)] after:content-[''] group-hover:after:origin-left group-hover:after:scale-x-100 group-focus-visible:after:origin-left group-focus-visible:after:scale-x-100">
            {link.text || link.label || "Learn more"}
          </span>
          <svg
            className="h-4 w-4 flex-none transition-transform duration-300 group-hover:-rotate-45 group-focus-visible:-rotate-45"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 12h14M13 5l7 7-7 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      )}
    </div>
  );
};

interface StickyContentCompProps {
  items?: StickyContentItem[];
  className?: string;
  leftClassName?: string;
  rightClassName?: string;
  contentClassName?: string;
  imageClassName?: string;
  containerHeight?: string;
  bgColor?: string;
  contentEnterYPercent?: number;
  contentExitYPercent?: number;
  contentTransitionDuration?: number;
  contentDelay?: number;
  stepGap?: number;
  enableImageScaleFlow?: boolean;
  initialImageScale?: number;
  activeImageScale?: number;
  exitImageScale?: number;
}

function StickyContentComp({
  items = [],
  className = "",
  leftClassName = "",
  rightClassName = "",
  contentClassName = "",
  imageClassName = "",
  containerHeight,
  bgColor,
  contentEnterYPercent = 12,
  contentExitYPercent = -12,
  contentTransitionDuration = 0.8,
  contentDelay = 0.28,
  stepGap = 2,
  enableImageScaleFlow = true,
  initialImageScale = 1.3,
  activeImageScale = 1.05,
  exitImageScale = 1,
}: StickyContentCompProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const contentRefsRef = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    if (!sectionRef.current || !stickyRef.current || !items.length) {
      return;
    }

    const reducedMotion = prefersReducedMotion();

    const context = gsap.context(() => {
      const contents = contentRefsRef.current;
      const images = imageRefsRef.current;

      contents.forEach((content, index) => {
        if (!content) return;
        gsap.set(content, {
          autoAlpha: index === 0 ? 1 : 0,
          yPercent: index === 0 ? 0 : contentEnterYPercent,
          zIndex: items.length - index,
        });
      });

      images.forEach((image, index) => {
        if (!image) return;
        gsap.set(image, {
          autoAlpha: reducedMotion ? (index === 0 ? 1 : 0) : 1,
          zIndex: items.length - index,
          clipPath: "inset(0% 0% 0% 0%)",
          scale: reducedMotion
            ? 1
            : enableImageScaleFlow
              ? index === 0
                ? activeImageScale
                : initialImageScale
              : 1,
          transformOrigin: "center center",
        });
      });

      const totalTimelineDuration = Math.max(1, (items.length - 1) * stepGap);
      const snapValues =
        items.length > 1
          ? Array.from({ length: items.length }, (_, index) => index / (items.length - 1))
          : [0];

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          snap: (
            items.length > 1
              ? {
                  snapTo: snapValues,
                  duration: { min: 0.2, max: 0.5 },
                  ease: "power2.inOut",
                  delay: 0,
                  inertia: false,
                }
              : false
          ) as any,
        },
      });

      items.forEach((_, index) => {
        if (index === items.length - 1) {
          return;
        }

        const currentContent = contents[index];
        const nextContent = contents[index + 1];
        const currentImage = images[index];
        const nextImage = images[index + 1];
        const stepStart = index * stepGap;
        const nextContentStart =
          stepStart + contentTransitionDuration + contentDelay;

        if (currentContent) {
          timeline.to(
            currentContent,
            {
              autoAlpha: 0,
              yPercent: contentExitYPercent,
              duration: contentTransitionDuration,
              ease: "power2.inOut",
            },
            stepStart,
          );
        }

        if (nextContent) {
          timeline.fromTo(
            nextContent,
            {
              autoAlpha: 0,
              yPercent: contentEnterYPercent,
            },
            {
              autoAlpha: 1,
              yPercent: 0,
              duration: contentTransitionDuration,
              ease: "power2.inOut",
            },
            nextContentStart,
          );
        }

        if (currentImage) {
          timeline.to(
            currentImage,
            reducedMotion
              ? { autoAlpha: 0, duration: stepGap, ease: "none" }
              : {
                  clipPath: "inset(0% 0% 100% 0%)",
                  scale: enableImageScaleFlow ? exitImageScale : 1,
                  duration: stepGap,
                  ease: "none",
                },
            stepStart,
          );
        }

        if (nextImage) {
          if (reducedMotion) {
            timeline.to(
              nextImage,
              { autoAlpha: 1, duration: stepGap, ease: "none" },
              stepStart,
            );
          } else if (enableImageScaleFlow) {
            timeline.to(
              nextImage,
              {
                scale: activeImageScale,
                duration: stepGap,
                ease: "none",
              },
              stepStart,
            );
          }
        }
      });

      timeline.duration(totalTimelineDuration);
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => context.revert();
  }, [
    items,
    contentEnterYPercent,
    contentExitYPercent,
    contentTransitionDuration,
    contentDelay,
    stepGap,
    enableImageScaleFlow,
    initialImageScale,
    activeImageScale,
    exitImageScale,
  ]);

  if (!items.length) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      className={`flex w-full justify-between relative ${className}`}
      style={{
        height: containerHeight || `${items.length * 100}vh`,
        ...(bgColor ? { backgroundColor: bgColor } : null),
      }}
    >
      <div
        ref={stickyRef}
        className="sticky top-0 flex h-screen w-full items-center justify-between px-6 sm:px-12 lg:px-16 max-[1025px]:flex-col-reverse max-[1025px]:justify-start max-[1025px]:px-6"
      >
        {/* Left Column: Text Content */}
        <div
          className={`relative h-[80vh] w-[46%] flex items-center max-[1025px]:h-[48%] max-[1025px]:w-full ${
            bgColor ? "" : "bg-transparent"
          } ${leftClassName}`}
          style={bgColor ? { backgroundColor: bgColor } : undefined}
        >
          {items.map((item, index) => (
            <div
              key={`content-${index}`}
              ref={(element) => {
                contentRefsRef.current[index] = element;
              }}
              className={`absolute inset-0 flex flex-col justify-center h-full w-full opacity-0 [&_a]:mb-2 [&_h3]:mb-3 [&_h3]:text-3xl sm:[&_h3]:text-4xl lg:[&_h3]:text-5xl [&_li]:text-sm sm:[&_li]:text-base [&_p]:text-sm sm:[&_p]:text-base ${contentClassName}`}
            >
              {renderStickyContent(item)}
            </div>
          ))}
        </div>

        {/* Right Column: Visual Showcase Container */}
        <div
          className={`relative h-[75vh] w-[48%] overflow-hidden rounded-3xl border border-slate-200/80 shadow-2xl bg-slate-900 max-[1025px]:mt-6 max-[1025px]:h-[44%] max-[1025px]:w-full ${rightClassName}`}
        >
          {items.map((item, index) => (
            <div
              key={`image-${index}`}
              ref={(element) => {
                imageRefsRef.current[index] = element;
              }}
              className={`absolute inset-0 h-full w-full opacity-0 ${imageClassName}`}
            >
              <img
                src={item.image}
                alt={item.alt || item.imageAlt || `sticky-image-${index + 1}`}
                className="h-full w-full object-cover"
                width={item.width || 1080}
                height={item.height || 1080}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export interface StickyContentWrapperProps {
  items?: StickyContentItem[];
  bgColor?: string;
  contentEnterYPercent?: number;
  contentTransitionDuration?: number;
  initialImageScale?: number;
  activeImageScale?: number;
  exitImageScale?: number;
}

export default function StickyContentWrapper({
  items = defaultItems,
  bgColor,
  contentEnterYPercent = 2,
  contentTransitionDuration = 0.9,
  initialImageScale = 1.3,
  activeImageScale = 1.05,
  exitImageScale = 1,
}: StickyContentWrapperProps) {
  return (
    <StickyContentComp
      items={items}
      bgColor={bgColor}
      contentEnterYPercent={contentEnterYPercent}
      contentExitYPercent={-2}
      contentTransitionDuration={contentTransitionDuration}
      contentDelay={0.35}
      initialImageScale={initialImageScale}
      activeImageScale={activeImageScale}
      exitImageScale={exitImageScale}
    />
  );
}

