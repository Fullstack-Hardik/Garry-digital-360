import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as React from "react";
import Navbar from "@/components/navbar";
import MeadowRiseFooter from "@/components/ui/meadow-rise-footer";
import { ShaderThumbnail } from "@/components/ui/shader-thumbnail";
import { BLOG_POSTS, getBlogBySlug } from "@/data/blogs";
import { ArrowLeft, ArrowRight, Clock, Calendar, User } from "lucide-react";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return { title: "Article Not Found | Garry Digital 360" };
  }
  return {
    title: `${post.title} | Garry Digital 360`,
    description: post.excerpt,
    alternates: { canonical: `/blogs/${post.id}` },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const currentIndex = BLOG_POSTS.findIndex((p) => p.id === post.id);
  const nextPost = BLOG_POSTS[(currentIndex + 1) % BLOG_POSTS.length];

  return (
    <div
      className="relative min-h-screen text-[#241c15] overflow-x-hidden"
      style={{
        backgroundColor: "#efe4cf",
        backgroundImage:
          "radial-gradient(circle at 18% 12%, rgba(255,250,240,0.85) 0%, rgba(243,231,208,0.65) 45%, rgba(226,208,178,0.9) 100%)",
      }}
    >
      {/* VINTAGE PAPER GRAIN & AGED VIGNETTE */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.22] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paper)' opacity='0.55'/%3E%3C/svg%3E\")",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          boxShadow: "inset 0 0 140px rgba(92, 62, 28, 0.24)",
        }}
      />

      <div className="relative z-10">
        <Navbar />

        <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-8 pb-24">
          {/* Back Navigation */}
          <div className="mb-8">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 rounded-full border border-[#5c4328]/20 bg-[#faf3e4]/80 px-4 py-2 text-xs font-mono uppercase tracking-[0.16em] text-[#4a3723] shadow-sm transition-all hover:bg-[#fffaf0] hover:-translate-x-0.5"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to All Articles
            </Link>
          </div>

          {/* VINTAGE MANUSCRIPT PAPER SHEET */}
          <article
            className="relative rounded-[1.75rem] border border-[#8c6b43]/25 px-6 py-8 sm:px-12 sm:py-14 md:px-16 md:py-16 shadow-[0_28px_70px_-22px_rgba(68,46,20,0.28),inset_0_1px_0_rgba(255,255,255,0.8)]"
            style={{
              backgroundColor: "#fbf5e8",
              backgroundImage:
                "linear-gradient(180deg, rgba(255,252,245,0.9) 0%, rgba(247,237,217,0.92) 100%)",
            }}
          >
            {/* Subtle Vintage Header Rule */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#6e5233]/20 pb-5 mb-7 font-mono text-[11px] uppercase tracking-[0.18em] text-[#6d5338]">
              <span className="rounded-full border border-[#6e5233]/25 bg-[#f2e6cf]/75 px-3 py-1 font-semibold text-[#4a3520]">
                {post.category}
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 opacity-75" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 opacity-75" />
                  {post.readTime}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 opacity-75" />
                  {post.author}
                </span>
              </div>
            </div>

            {/* Article Title */}
            <h1 className="font-serif text-3xl sm:text-5xl font-normal tracking-[-0.02em] leading-[1.14] text-[#1f160e]">
              {post.title}
            </h1>

            <p className="mt-5 font-serif italic text-lg sm:text-xl leading-relaxed text-[#57432e]">
              {post.excerpt}
            </p>

            {/* Framed Live Shader Artwork */}
            <div className="my-9 overflow-hidden rounded-2xl border border-[#6e5233]/20 bg-[#1a140e] p-1.5 shadow-[0_14px_34px_-12px_rgba(45,30,14,0.35)]">
              <div className="relative aspect-[16/8] w-full overflow-hidden rounded-xl">
                <ShaderThumbnail
                  variant={post.shaderVariant}
                  colors={post.shaderColors}
                  seed={post.shaderSeed}
                />
              </div>
            </div>

            {/* Editorial Paper Body */}
            <div className="space-y-6 font-serif text-[17px] sm:text-[18.5px] leading-[1.82] text-[#2c2117]">
              {post.content.map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#5c3d1e]"
                      : undefined
                  }
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Key Takeaways Marginalia Box */}
            <div className="mt-12 rounded-2xl border border-[#785937]/25 bg-[#f2e5cb]/65 p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#6d5133] mb-4">
                Key Engineering Takeaways
              </p>
              <ul className="space-y-3 font-serif text-[16px] leading-relaxed text-[#35271a]">
                {post.takeaways.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7c562c]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Next Article Footer Bar */}
            <div className="mt-12 pt-8 border-t border-[#6e5233]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#785c3e]">
                  Continue Reading
                </p>
                <p className="font-serif text-lg text-[#241a10] mt-0.5">{nextPost.title}</p>
              </div>
              <Link
                href={`/blogs/${nextPost.id}`}
                className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-[#2b1f14] px-5 py-2.5 text-xs font-medium text-[#fbf5e8] transition-all hover:bg-[#43301e] hover:translate-x-0.5 shrink-0"
              >
                Next Article
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        </main>

        <div id="contact" className="w-full">
          <MeadowRiseFooter
            name="Garry Digital 360"
            heading="Transform your startup with *360° digital scale* today."
            subheading="Custom websites, scalable software, 8K 360° virtual tours, technical SEO, and high-converting video & ad campaigns."
            cta={{ label: "Contact Us", href: "/contact" }}
            tagline="Garry Digital 360 — Accelerating brands through high-impact software and marketing engineering."
            placeholder="Enter your email"
            preset="golden"
          />
        </div>
      </div>
    </div>
  );
}
