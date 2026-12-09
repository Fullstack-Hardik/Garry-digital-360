"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Typewriter } from "@/components/ui/typewriter";
import { ShaderThumbnail, type ShaderVariant } from "@/components/ui/shader-thumbnail";
import { Search, Clock, ArrowUpRight, X } from "lucide-react";

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: "Web & Next.js" | "SEO & Growth" | "360° Virtual Tours" | "AI & Engineering";
  readTime: string;
  date: string;
  shaderVariant: ShaderVariant;
  shaderColors: [string, string, string];
  shaderSeed: number;
  content: string[];
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: "nextjs-16-subsecond-architecture",
    title: "Next.js App Router & Sub-Second Web Architecture in 2026",
    excerpt:
      "How we engineer modern business platforms with React Server Components, edge caching, and zero-bloat UI for instant Core Web Vitals.",
    category: "Web & Next.js",
    readTime: "6 min read",
    date: "Dec 2026",
    shaderVariant: "aurora",
    shaderColors: ["#091326", "#1d4ed8", "#38bdf8"],
    shaderSeed: 1.4,
    content: [
      "Speed is no longer a technical bonus—it directly determines conversion rates and Google search rankings. At Garry Digital 360, every website begins with a clean Next.js App Router architecture.",
      "By keeping heavy data fetching on the server and hydrating only interactive islands on the client, pages load with minimal JavaScript overhead even on mobile 4G networks.",
      "Combined with strict semantic HTML, structured JSON-LD schema, and image optimization, your website becomes a fast, reliable sales engine built to scale.",
    ],
  },
  {
    id: "360-virtual-tours-google-maps",
    title: "How 360° Virtual Tours Boost Google Maps Rankings & Walk-Ins",
    excerpt:
      "Why hotels, showrooms, clinics, and retail spaces using verified Street View 360° tours see higher trust and local discovery.",
    category: "360° Virtual Tours",
    readTime: "5 min read",
    date: "Nov 2026",
    shaderVariant: "caustics",
    shaderColors: ["#042f2e", "#0f766e", "#67e8f9"],
    shaderSeed: 2.7,
    content: [
      "Customers decide whether to visit a showroom, restaurant, or clinic within seconds of opening Google Maps. Static photos can feel staged—an interactive 360° walkthrough builds immediate authenticity.",
      "As a Google Street View Trusted workflow, our 8K HDR panoramic shoots embed directly onto your Google Business Profile and website, increasing dwell time and engagement signals.",
      "More time spent exploring your space signals relevance to local search algorithms, helping your business stand out ahead of nearby competitors.",
    ],
  },
  {
    id: "technical-seo-roadmap",
    title: "Technical SEO Checklist: From Zero Visibility to Page One",
    excerpt:
      "Clean URL structures, Core Web Vitals, local schema markup, and search-intent content systems that drive compounding organic traffic.",
    category: "SEO & Growth",
    readTime: "7 min read",
    date: "Nov 2026",
    shaderVariant: "topography",
    shaderColors: ["#1e1b2e", "#db2777", "#fbbf24"],
    shaderSeed: 3.9,
    content: [
      "Great design means nothing if customers cannot find you. Rather than bolting SEO on at the end, we weave technical SEO into every component from day one.",
      "We structure heading hierarchies cleanly, eliminate duplicate meta tags, configure canonical URLs, and integrate LocalBusiness and FAQ schema so search engines understand your exact services.",
      "Paired with consistent local authority signals, businesses achieve steady organic lead flow without depending solely on paid ad spend.",
    ],
  },
  {
    id: "ai-integrations-for-smes",
    title: "Practical AI & WhatsApp Automation for Growing Businesses",
    excerpt:
      "Embedding smart lead qualification, instant WhatsApp routing, and automated CRM workflows into everyday operations.",
    category: "AI & Engineering",
    readTime: "5 min read",
    date: "Oct 2026",
    shaderVariant: "nebula",
    shaderColors: ["#0b0f19", "#6d28d9", "#e879f9"],
    shaderSeed: 5.2,
    content: [
      "AI does not need to be complicated to create real ROI. For most growing brands, the biggest bottleneck is slow response times to incoming inquiries.",
      "By connecting clean web forms and AI assistants directly to WhatsApp Business and internal CRM dashboards, teams reply in seconds instead of hours.",
      "We focus on reliable, maintainable integrations—no fragile hacks or unnecessary complexity.",
    ],
  },
  {
    id: "custom-software-vs-templates",
    title: "Custom Software vs. Off-the-Shelf Tools: When to Build Your Own",
    excerpt:
      "Understanding when a tailored portal, inventory CRM, or booking engine pays for itself over rigid monthly SaaS subscriptions.",
    category: "Web & Next.js",
    readTime: "6 min read",
    date: "Oct 2026",
    shaderVariant: "prism",
    shaderColors: ["#0f172a", "#0284c7", "#a7f3d0"],
    shaderSeed: 6.8,
    content: [
      "Many companies juggle five disconnected spreadsheets and expensive SaaS subscriptions just to manage daily bookings, invoices, and staff logs.",
      "A focused custom web application unifies your exact workflow under one fast interface—giving managers real-time analytics and eliminating manual copy-pasting.",
      "We start with a clear working demo first so you can test the flow with your team before full deployment.",
    ],
  },
  {
    id: "high-converting-video-ads",
    title: "Short-Form Video Ads & Reels That Stop the Scroll",
    excerpt:
      "Crafting sharp hooks in the first two seconds, crisp sound design, and retargeting funnels across Instagram and Meta Ads.",
    category: "SEO & Growth",
    readTime: "4 min read",
    date: "Sep 2026",
    shaderVariant: "plasma",
    shaderColors: ["#1f1024", "#e11d48", "#fb923c"],
    shaderSeed: 8.1,
    content: [
      "Attention spans on Reels and Shorts are measured in milliseconds. Smooth pacing, bold visual storytelling, and clear value propositions separate profitable campaigns from wasted ad spend.",
      "At Garry Digital 360, we pair studio-grade video editing with targeted Meta and Google Ads funnels so every creative asset drives measurable inquiries.",
    ],
  },
];

const CATEGORIES = ["All", "Web & Next.js", "SEO & Growth", "360° Virtual Tours", "AI & Engineering"] as const;

export function BlogsClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const reduced = useReducedMotion();

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCat = selectedCategory === "All" || post.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-20">
      {/* CLEAN TYPEWRITER-ONLY HERO */}
      <section aria-label="Blog Typewriter" className="py-4 md:py-8">
        <div className="mx-auto max-w-4xl">
          <div className="relative h-[340px] sm:h-[410px] w-full rounded-[2rem] overflow-hidden bg-white/45 backdrop-blur-2xl border border-white/85 shadow-[0_24px_70px_-20px_rgba(15,23,42,0.12),inset_0_1px_0_0_rgba(255,255,255,0.95)] p-2 sm:p-3">
            <Typewriter
              color="#93C5FD"
              label="GARRY DIGITAL 360"
              speed={15}
              columns={36}
              hold={3500}
              startDelay={400}
              text={
                "Welcome to Garry Digital 360.\n\nWe are a modern digital & software startup crafting sub-second Next.js apps, SEO engines, and 8K 360° virtual tours.\n\nClick here to type or scroll below."
              }
              className="h-full w-full"
            />
          </div>
        </div>
      </section>

      {/* SEARCH & CATEGORY FILTERS BELOW HERO */}
      <section aria-label="Filter Articles" className="mt-8 mb-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 rounded-2xl bg-white/45 backdrop-blur-2xl border border-white/80 p-3.5 sm:p-4 shadow-[0_8px_30px_-10px_rgba(15,23,42,0.06)]">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-slate-950 text-white shadow-sm"
                      : "bg-white/60 text-slate-600 hover:bg-white hover:text-slate-950 border border-slate-900/[0.06]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full h-10 pl-10 pr-4 rounded-full bg-white/70 border border-slate-900/[0.08] text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900/25 focus:bg-white transition-colors"
            />
          </div>
        </div>
      </section>

      {/* GLASSMORPHISM BLOG GRID WITH LIVE SHADER THUMBNAILS */}
      <section aria-label="Blog Articles">
        {filteredPosts.length === 0 ? (
          <div className="rounded-3xl bg-white/50 backdrop-blur-2xl border border-white/80 p-12 text-center text-slate-600">
            No articles matched &ldquo;{query}&rdquo;. Try clearing the search filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredPosts.map((post, idx) => (
              <motion.article
                key={post.id}
                onClick={() => setActivePost(post)}
                initial={
                  reduced
                    ? { opacity: 1 }
                    : { opacity: 0, y: 24, scale: 0.985 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(idx * 0.06, 0.24),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group cursor-pointer flex flex-col justify-between rounded-[1.75rem] bg-white/55 hover:bg-white/80 backdrop-blur-2xl border border-white/90 p-3.5 shadow-[0_14px_40px_-14px_rgba(15,23,42,0.08),inset_0_1px_0_0_rgba(255,255,255,0.95)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_54px_-16px_rgba(15,23,42,0.14)]"
                style={{ WebkitBackdropFilter: "blur(24px)" }}
              >
                <div>
                  {/* Live Procedural GLSL Shader Thumbnail */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.2rem] bg-slate-950 shadow-inner">
                    <ShaderThumbnail
                      variant={post.shaderVariant}
                      colors={post.shaderColors}
                      seed={post.shaderSeed}
                      className="transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-3 py-1 text-[11px] font-medium tracking-wide text-white">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-950/35 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[11px] text-white/90">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  {/* Card Copy */}
                  <div className="px-2.5 pt-5 pb-2">
                    <h2 className="text-[1.18rem] font-semibold tracking-[-0.015em] text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                      {post.title}
                    </h2>

                    <p className="mt-2.5 text-[13.5px] text-slate-600 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="mx-2.5 mt-4 pt-3.5 pb-1.5 border-t border-slate-900/[0.06] flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">{post.date}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                    Read Article
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* GLASSMORPHISM ARTICLE READER MODAL */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-md p-4"
            onClick={() => setActivePost(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl rounded-[2rem] bg-white/90 backdrop-blur-2xl border border-white overflow-hidden shadow-2xl text-slate-900 max-h-[86vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Shader Header */}
              <div className="relative h-44 sm:h-52 w-full bg-slate-950">
                <ShaderThumbnail
                  variant={activePost.shaderVariant}
                  colors={activePost.shaderColors}
                  seed={activePost.shaderSeed}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  aria-label="Close article"
                  className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/20 hover:bg-white/35 backdrop-blur-md border border-white/30 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="absolute bottom-4 left-6 flex items-center gap-2.5">
                  <span className="rounded-full bg-white/20 backdrop-blur-md border border-white/25 px-3 py-1 text-xs font-medium text-white">
                    {activePost.category}
                  </span>
                  <span className="text-xs text-white/85">
                    {activePost.date} · {activePost.readTime}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-9">
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight">
                  {activePost.title}
                </h2>

                <div className="mt-6 space-y-4 text-slate-700 text-[15.5px] leading-relaxed">
                  {activePost.content.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
