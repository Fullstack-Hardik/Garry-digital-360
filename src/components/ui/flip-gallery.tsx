"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { useCallback, useEffect, useRef, useState } from "react";

gsap.registerPlugin(Flip, useGSAP);

export type FlipItem = { src: string; alt: string; title: string; note?: string };

type Props = {
  items: FlipItem[];
  /** Seconds each picture stays before the gallery moves on by itself. 0 turns autoplay off. */
  interval?: number;
  /** How long the swap takes, in seconds. */
  duration?: number;
  className?: string;
};

const RING = 2 * Math.PI * 15;

export function FlipGallery({ items, interval = 4.5, duration = 0.9, className = "" }: Props) {
  const root = useRef<HTMLElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const count = items.length;
  const [view, setView] = useState({ active: 0, slots: items.map((_, i) => i).slice(1) });
  const [label, setLabel] = useState(0);
  const words = useRef<gsap.core.Timeline | null>(null);
  const placed = useRef(view);
  const { active, slots } = view;

  const placeOf = (i: number, v: typeof view) =>
    root.current!.querySelector<HTMLElement>(
      i === v.active ? "[data-viewer]" : `[data-slot="${v.slots.indexOf(i)}"]`
    )!;
  const frames = () => gsap.utils.toArray<HTMLElement>("[data-frame]", root.current);

  const settle = useCallback(() => {
    if (!root.current) return;
    frames().forEach((f, i) => Flip.fit(f, placeOf(i, placed.current), { scale: false }));
  }, []);

  useEffect(() => {
    settle();
    const ro = new ResizeObserver(settle);
    ro.observe(root.current!);
    return () => ro.disconnect();
  }, [settle]);

  const show = useCallback(
    (target: number) => {
      const to = ((target % count) + count) % count;
      if (to === active || busy.current) return;
      setView((v) => ({ active: to, slots: v.slots.map((s) => (s === to ? v.active : s)) }));
    },
    [active, count]
  );

  useEffect(() => {
    if (!root.current || placed.current.active === view.active) return;
    const from = placed.current.active;
    placed.current = view;
    const fs = frames();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      queueMicrotask(() => setLabel(view.active));
      settle();
      return;
    }
    busy.current = true;
    gsap.set(fs[view.active], { zIndex: 3 });
    gsap.set(fs[from], { zIndex: 2 });
    Flip.fit(fs[from], placeOf(from, view), { scale: false, duration, ease: "power3.inOut" });
    Flip.fit(fs[view.active], placeOf(view.active, view), {
      scale: false,
      duration,
      ease: "power3.inOut",
      onComplete: () => {
        busy.current = false;
        gsap.set(fs, { zIndex: 1 });
      },
    });
    const lines = caption.current ? Array.from(caption.current.children) : [];
    words.current?.kill();
    words.current = gsap
      .timeline()
      .to(lines, { yPercent: -50, opacity: 0, duration: 0.25, ease: "power2.in", stagger: 0.03 })
      .add(() => setLabel(view.active))
      .fromTo(
        lines,
        { yPercent: 60, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.06, immediateRender: false },
        "+=0.15"
      );
  }, [view, duration, settle]);

  const timer = useRef<gsap.core.Tween | null>(null);
  const paused = useRef({ hover: false, away: false });
  const started = useRef(false);

  useGSAP(
    () => {
      if (!ring.current) return;
      if (!interval || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(ring.current, { strokeDashoffset: RING });
        return;
      }
      timer.current = gsap.fromTo(
        ring.current,
        { strokeDashoffset: RING },
        {
          strokeDashoffset: 0,
          duration: interval,
          ease: "none",
          delay: started.current ? duration * 0.6 : 0,
          onComplete: () => show(active + 1),
        }
      );
      started.current = true;
      if (paused.current.hover || paused.current.away) timer.current.pause();
      return () => {
        timer.current?.kill();
      };
    },
    { dependencies: [active, interval, show], revertOnUpdate: true }
  );

  const hold = () => {
    const p = paused.current;
    if (p.hover || p.away) timer.current?.pause();
    else timer.current?.resume();
  };

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      paused.current.away = !e.isIntersecting;
      hold();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const nudge = (slot: number, on: boolean) => {
    const img = frames()[slots[slot]]?.firstElementChild;
    if (img) gsap.to(img, { scale: on ? 1.06 : 1, duration: 0.7, ease: "power3.out" });
  };

  const it = items[label];
  const pad = (v: number) => String(v).padStart(2, "0");
  const ctrl =
    "transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer";

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label="360 Virtual Tours Gallery"
      onPointerEnter={() => ((paused.current.hover = true), hold())}
      onPointerLeave={() => ((paused.current.hover = false), hold())}
      onFocus={() => ((paused.current.hover = true), hold())}
      onBlur={() => ((paused.current.hover = false), hold())}
      className={`relative grid gap-3 lg:grid-cols-[minmax(0,1fr)_calc(70svh_*_0.725_+_1.2vw)] lg:gap-0 ${className}`}
    >
      <div
        data-viewer
        className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-slate-900 sm:aspect-[4/3] lg:aspect-auto lg:h-[70svh]"
      >
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-end bg-[linear-gradient(to_top,rgb(0_0_0/0.68),rgb(0_0_0/0)_50%)] p-[clamp(16px,2vw,28px)] text-white">
          <div className="flex items-end justify-between gap-6">
            <div ref={caption} className="min-w-0 overflow-hidden">
              <p className="text-[clamp(1.5rem,2.6vw,2.5rem)] leading-[1.05] font-medium tracking-[-0.03em]">
                {it.title}
              </p>
              {it.note && <p className="mt-1.5 text-[14px] leading-5 text-white/80">{it.note}</p>}
            </div>
            <div className="pointer-events-auto flex shrink-0 items-center gap-4 text-[14px] leading-5">
              <button type="button" onClick={() => show(active - 1)} className={`${ctrl} lg:hidden`}>
                Prev
              </button>
              <div className="relative grid size-11 place-items-center">
                <svg viewBox="0 0 36 36" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
                  <circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
                  <circle
                    ref={ring}
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeDasharray={RING}
                    strokeDashoffset={RING}
                  />
                </svg>
                <span className="text-[12px] tabular-nums" aria-hidden="true">
                  {pad(active + 1)}
                </span>
              </div>
              <button type="button" onClick={() => show(active + 1)} className={`${ctrl} lg:hidden`}>
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:flex lg:h-[70svh]">
        <div className="hidden flex-1 items-end justify-center gap-6 text-[14px] leading-5 text-white lg:flex">
          <button
            type="button"
            onClick={() => show(active - 1)}
            className="cursor-pointer transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() => show(active + 1)}
            className="cursor-pointer transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
          >
            Next
          </button>
        </div>
        <ul className="grid grid-cols-4 gap-2 lg:h-full lg:w-[calc((70svh_-_2.4vw)/4*4/3*1.1)] lg:shrink-0 lg:grid-cols-1 lg:grid-rows-4 lg:gap-[0.8vw]">
          {slots.map((i, k) => (
            <li key={k} className="lg:min-h-0">
              <button
                type="button"
                data-slot={k}
                onClick={() => show(i)}
                onPointerEnter={() => nudge(k, true)}
                onPointerLeave={() => nudge(k, false)}
                aria-label={`Show ${items[i].title}`}
                className="relative block aspect-square w-full rounded-xl overflow-hidden bg-slate-900 outline-offset-2 focus-visible:outline-2 focus-visible:outline-current lg:aspect-auto lg:h-full cursor-pointer"
              />
            </li>
          ))}
        </ul>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {items.map((t, i) => (
          <div key={t.src + i} data-frame className="absolute top-0 left-0 z-[1] overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={t.src} alt="" className="size-full object-cover" />
          </div>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {items[active].title}, {active + 1} of {count}. {items[active].alt}
      </p>
    </section>
  );
}

export default FlipGallery;
