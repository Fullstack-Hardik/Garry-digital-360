"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Typewriter } from "@/components/ui/typewriter";
import { ShaderThumbnail } from "@/components/ui/shader-thumbnail";
import { BLOG_POSTS } from "@/data/blogs";
import { Search, Clock, ArrowUpRight } from "lucide-react";

const CATEGORIES = ["All", "Web & Next.js", "SEO & Growth", "360° Virtual Tours", "AI & Engineering"] as const;

export function BlogsClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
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
      {/* CLEAN REALISTIC TYPEWRITER-ONLY HERO (NO BOX BACKGROUND) */}
      <section aria-label="Blog Typewriter" className="pt-2 pb-4 md:pt-4 md:pb-6 overflow-x-clip">
        <div className="mx-auto max-w-4xl">
          <div className="relative h-[470px] sm:h-[540px] md:h-[580px] w-full flex items-center justify-center">
            <div className="h-full w-full scale-[1.18] sm:scale-100 origin-center transition-transform">
              <Typewriter
                color="#7EB6D9"
                label="GARRY DIGITAL 360"
                speed={14}
                columns={34}
                jitter={0.35}
                humanize={true}
                hold={3600}
                startDelay={350}
                text={
                  "Welcome to Garry Digital 360.\n\nWe are a modern digital & software studio crafting sub-second Next.js apps, SEO engines, and 8K 360° virtual tours.\n\nClick the keys to type, or scroll below."
                }
                className="h-full w-full drop-shadow-[0_28px_42px_rgba(15,23,42,0.16)]"
              />
            </div>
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
                className="group rounded-[1.75rem] bg-white/55 hover:bg-white/80 backdrop-blur-2xl border border-white/90 shadow-[0_14px_40px_-14px_rgba(15,23,42,0.08),inset_0_1px_0_0_rgba(255,255,255,0.95)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_54px_-16px_rgba(15,23,42,0.14)]"
                style={{ WebkitBackdropFilter: "blur(24px)" }}
              >
                <Link
                  href={`/blogs/${post.id}`}
                  className="flex h-full flex-col justify-between p-3.5"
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
                </Link>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
