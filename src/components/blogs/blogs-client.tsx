"use client";

import React, { useMemo, useState } from "react";
import { Typewriter } from "@/components/ui/typewriter";
import { Search, Clock, ArrowUpRight, X, Sparkles } from "lucide-react";

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: "Web & Next.js" | "SEO & Growth" | "360° Virtual Tours" | "AI & Engineering";
  readTime: string;
  date: string;
  featured?: boolean;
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
    featured: true,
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
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4 pb-20">
      {/* HERO SECTION WITH INTERACTIVE TYPEWRITER */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-8 md:py-12">
        <div className="lg:col-span-6 text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/65 backdrop-blur-md px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-700 ring-1 ring-slate-900/10 mb-4 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            Insights &amp; Engineering Journal
          </span>
          <h1 className="font-changa text-4xl sm:text-5xl md:text-6xl font-normal tracking-wide text-slate-900 leading-[1.06]">
            The Garry Digital 360 Blog
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
            Practical playbooks on full-stack web engineering, technical SEO, 360° spatial virtual tours, and high-converting digital growth—straight from our studio.
          </p>

          {/* Glassmorphic Search & Filter Bar */}
          <div className="mt-7 space-y-4">
            <div className="relative max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles on Next.js, SEO, 360°..."
                className="w-full h-11 pl-10 pr-4 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/85 shadow-[0_6px_24px_-6px_rgba(15,23,42,0.08)] text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer backdrop-blur-md border ${
                      active
                        ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                        : "bg-white/55 text-slate-700 border-white/80 hover:bg-white/85"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Typewriter auto-writing welcome letter about startup */}
        <div className="lg:col-span-6">
          <div className="relative h-[340px] sm:h-[390px] w-full rounded-3xl overflow-hidden bg-white/45 backdrop-blur-2xl border border-white/85 shadow-[0_20px_60px_-15px_rgba(37,99,235,0.14),inset_0_1px_0_0_rgba(255,255,255,0.95)] p-2">
            <Typewriter
              color="#93C5FD"
              label="GARRY DIGITAL 360"
              speed={15}
              columns={34}
              hold={3500}
              startDelay={400}
              text={
                "Welcome to Garry Digital 360.\n\nWe are a modern digital & software startup crafting sub-second Next.js apps, SEO engines, and 8K 360° virtual tours.\n\nClick here to type or read on."
              }
              className="h-full w-full"
            />
          </div>
        </div>
      </section>

      {/* GLASSMORPHISM BLOG GRID */}
      <section aria-label="Blog Articles" className="mt-8">
        {filteredPosts.length === 0 ? (
          <div className="rounded-3xl bg-white/50 backdrop-blur-2xl border border-white/80 p-12 text-center text-slate-600">
            No articles matched &ldquo;{query}&rdquo;. Try clearing the search filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => setActivePost(post)}
                className="group cursor-pointer flex flex-col justify-between rounded-3xl bg-white/50 hover:bg-white/75 backdrop-blur-2xl border border-white/85 p-6 shadow-[0_12px_40px_-12px_rgba(15,23,42,0.08),inset_0_1px_0_0_rgba(255,255,255,0.95)] transition-all duration-300 hover:-translate-y-1"
                style={{ WebkitBackdropFilter: "blur(24px)" }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-block rounded-full bg-blue-500/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-blue-700 border border-blue-500/15">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                    {post.title}
                  </h2>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-900/5 flex items-center justify-between text-xs font-semibold text-slate-800">
                  <span className="text-slate-500 font-normal">{post.date}</span>
                  <span className="inline-flex items-center gap-1 text-blue-700 group-hover:translate-x-0.5 transition-transform">
                    Read Article
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* GLASSMORPHISM ARTICLE READER MODAL */}
      {activePost ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 backdrop-blur-md p-4"
          onClick={() => setActivePost(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl bg-white/85 backdrop-blur-2xl border border-white p-7 sm:p-10 shadow-2xl text-slate-900 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close article"
              className="absolute top-5 right-5 h-9 w-9 rounded-full bg-slate-900/5 hover:bg-slate-900/10 flex items-center justify-center text-slate-700 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="rounded-full bg-blue-600/10 px-3 py-1 text-xs font-semibold text-blue-700">
                {activePost.category}
              </span>
              <span className="text-xs text-slate-500">
                {activePost.date} · {activePost.readTime}
              </span>
            </div>

            <h2 className="font-changa text-3xl sm:text-4xl font-normal tracking-wide text-slate-900 leading-tight">
              {activePost.title}
            </h2>

            <div className="mt-6 space-y-4 text-slate-700 text-base leading-relaxed">
              {activePost.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
