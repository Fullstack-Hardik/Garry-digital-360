"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Sparkles } from "lucide-react";

export interface ArcListItem {
  id: string | number;
  title: string;
  category: string;
  description: string;
  image: string;
  tags?: string[];
  url?: string;
}

export interface ArcListProps {
  items: ArcListItem[];
  className?: string;
  curve?: number; // 0 to 1
  imageSide?: "left" | "right";
  activeColor?: string;
  textColor?: string;
  shrink?: number;
  onSelect?: (item: ArcListItem, index: number) => void;
}

export default function ArcList({
  items,
  className,
  curve = 0.6,
  imageSide = "left",
  activeColor = "#a855f7",
  textColor = "#64748b",
  shrink = 0.25,
  onSelect,
}: ArcListProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const activeItem = items[activeIndex] ?? items[0];

  const handleSelect = (item: ArcListItem, index: number) => {
    setActiveIndex(index);
    onSelect?.(item, index);
  };

  // Keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        setActiveIndex((prev) => (prev + 1) % items.length);
      } else if (e.key === "ArrowUp") {
        setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [items.length]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-b from-slate-950 via-slate-900 to-black p-6 sm:p-10 text-white shadow-2xl backdrop-blur-xl",
        className
      )}
    >
      {/* Background galaxy cosmic radial ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-purple-600/15 blur-[120px]" />
        <div className="absolute top-1/2 -right-40 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-indigo-600/15 blur-[140px]" />
        <div className="absolute -bottom-40 left-1/3 h-[450px] w-[450px] rounded-full bg-fuchsia-600/10 blur-[130px]" />
        {/* Subtle celestial stars overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
      </div>

      {/* Header Info */}
      <div className="relative z-10 mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between border-b border-white/10 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-purple-300 backdrop-blur-md mb-3">
            <Sparkles className="h-3.5 w-3.5 text-purple-400 animate-pulse" />
            <span>Core Capabilities & Innovation</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Transformative Digital Services
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-xl">
            Explore Garry Digital 360’s high-performance ecosystem, engineered to deliver measurable scale and immersive engagement.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center gap-2 text-xs font-mono text-slate-400">
          <span className="text-purple-400 font-bold text-sm">
            0{activeIndex + 1}
          </span>
          <span>/</span>
          <span>0{items.length}</span>
        </div>
      </div>

      {/* Main Grid: Arc list on one side, Image preview with galaxy depth on other */}
      <div
        className={cn(
          "relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center",
          imageSide === "right" ? "lg:flex-row" : ""
        )}
      >
        {/* Arc Titles List */}
        <div
          className={cn(
            "lg:col-span-6 flex flex-col justify-center py-4",
            imageSide === "right" ? "order-1" : "order-2 lg:order-2"
          )}
        >
          <div className="flex flex-col space-y-2 relative">
            {items.map((item, idx) => {
              const diff = idx - activeIndex;
              const isActive = diff === 0;
              // Arc curvature calculation: offset X based on distance from center
              const arcOffset = Math.sin((diff / Math.max(items.length, 1)) * Math.PI) * (curve * 60);
              const scale = Math.max(0.75, 1 - Math.abs(diff) * shrink);
              const opacity = isActive ? 1 : Math.max(0.25, 0.7 - Math.abs(diff) * 0.15);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item, idx)}
                  style={{
                    transform: `translateX(${arcOffset}px) scale(${scale})`,
                    transformOrigin: imageSide === "left" ? "left center" : "right center",
                    transition: "all 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  className={cn(
                    "group relative flex items-center gap-4 text-left px-5 py-3.5 rounded-2xl transition-all cursor-pointer select-none",
                    isActive
                      ? "bg-white/[0.08] backdrop-blur-md border border-purple-500/40 shadow-[0_4px_24px_-4px_rgba(168,85,247,0.35)]"
                      : "hover:bg-white/[0.04] border border-transparent"
                  )}
                >
                  {/* Active Indicator Pillar / Dot */}
                  <div
                    className={cn(
                      "w-2.5 h-2.5 rounded-full transition-all duration-300 shrink-0",
                      isActive
                        ? "bg-purple-400 shadow-[0_0_12px_#c084fc] scale-125"
                        : "bg-slate-700 group-hover:bg-slate-500"
                    )}
                  />

                  {/* Item Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        {item.category}
                      </span>
                      {isActive && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-medium">
                          Active
                        </span>
                      )}
                    </div>
                    <div
                      className={cn(
                        "text-lg sm:text-xl md:text-2xl font-bold tracking-tight transition-colors duration-300 truncate",
                        isActive
                          ? "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)]"
                          : "text-slate-400 group-hover:text-slate-200"
                      )}
                    >
                      {item.title}
                    </div>
                  </div>

                  {/* Arrow Indicator */}
                  <div
                    className={cn(
                      "transition-all duration-300 shrink-0",
                      isActive
                        ? "opacity-100 translate-x-0 text-purple-400"
                        : "opacity-0 -translate-x-2 text-slate-500 group-hover:opacity-60"
                    )}
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Deep Galaxy / Cosmic Image Preview Card */}
        <div
          className={cn(
            "lg:col-span-6 relative",
            imageSide === "right" ? "order-2" : "order-1 lg:order-1"
          )}
        >
          <div className="relative group overflow-hidden rounded-3xl border border-white/15 bg-slate-900/80 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-md aspect-[16/11] flex flex-col justify-end">
            {/* Background image transition */}
            <div className="absolute inset-0">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                key={activeItem.id}
                className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 filter brightness-90 contrast-110"
              />
              {/* Deep Galaxy cosmic gradient vignette overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30" />
              <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/80 pointer-events-none" />
            </div>

            {/* Content overlay inside preview card */}
            <div className="relative z-10 p-6 sm:p-8">
              {/* Tags */}
              {activeItem.tags && activeItem.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {activeItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/90 bg-white/10 backdrop-blur-md rounded-full border border-white/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {activeItem.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-300/90 line-clamp-3 leading-relaxed">
                {activeItem.description}
              </p>

              {/* Action Button */}
              <div className="mt-5 flex items-center gap-3">
                <a
                  href={activeItem.url ?? "#contact"}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 transition-all shadow-[0_4px_18px_rgba(147,51,234,0.45)] hover:shadow-[0_6px_25px_rgba(147,51,234,0.65)] hover:scale-105 active:scale-95"
                >
                  <span>Start Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <span className="text-xs text-slate-400 font-mono">
                  Custom Engineering
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

