import type { Metadata } from "next";
import * as React from "react";
import Navbar from "@/components/navbar";
import Aurora from "@/components/ui/Aurora";
import { WarpCarousel, type WarpCard } from "@/components/ui/warp-carousel";
import { WhatsAppContactForm } from "@/components/ui/login-form";
import CloudAtlas from "@/components/ui/cloud-atlas";
import MeadowRiseFooter from "@/components/ui/meadow-rise-footer";
import { Mail, PhoneCall, MapPin, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Garry Digital 360 — Web Development, SEO & 360° Virtual Tours",
  description:
    "Connect with Garry Digital 360 for custom Website Development, SEO & Local Google Maps ranking, and 360° Virtual Tour photography. Reach us on WhatsApp or email.",
};

const SERVICE_WARP_CARDS: WarpCard[] = [
  {
    title: "Custom Code\n& Platforms",
    illustration: "web",
    shadeLabel: "Web Development",
    shadeSublabel: "Next.js • React • Softwares",
    accent: "#38bdf8",
    glow: "#0ea5e9",
    mesh: [
      "#08203e", "#0c2d57", "#113a6f", "#0b284d", "#071a33", "#0a2549",
      "#0d3263", "#124687", "#185cb0", "#13478c", "#0c2b56", "#0e3870",
      "#134b96", "#1d6fd6", "#2b88f5", "#1f6fd1", "#124182", "#154f9e",
      "#175ec2", "#2684ff", "#4aa6ff", "#318cf7", "#1650a3", "#1859b5",
      "#0d3573", "#1967cf", "#379dff", "#5cb9ff", "#216dd4", "#103a78",
      "#061b3d", "#0c2e61", "#1a56a8", "#2d7ee6", "#10346e", "#071836",
      "#030c1f", "#071530", "#0c2247", "#122f5e", "#07142b", "#040b1a",
    ],
  },
  {
    title: "Rank Higher\nOrganically",
    illustration: "seo",
    shadeLabel: "SEO",
    shadeSublabel: "Search • Local • Authority",
    accent: "#c084fc",
    glow: "#8b5cf6",
    mesh: [
      "#1f0b3d", "#2c1154", "#3b176e", "#2b1052", "#1c0936", "#260f47",
      "#331661", "#4b208f", "#662cc2", "#4e2296", "#2f1359", "#3a196e",
      "#471f85", "#692ec7", "#8c46f5", "#6d32cc", "#3e1b75", "#4c228f",
      "#502496", "#7d3de3", "#a76bff", "#8245e8", "#481f87", "#53259c",
      "#2d1259", "#522599", "#8347e6", "#b27eff", "#5e2ab0", "#30135e",
      "#180933", "#2d1259", "#4f2294", "#7136cc", "#2d1257", "#16082e",
      "#0c041c", "#170833", "#260f52", "#34166b", "#180933", "#0c041c",
    ],
  },
  {
    title: "Google Maps\n& VR Spaces",
    illustration: "360",
    shadeLabel: "360° Virtual Tour",
    shadeSublabel: "Street View • 8K HDR",
    accent: "#2dd4bf",
    glow: "#14b8a6",
    mesh: [
      "#04292b", "#063a3d", "#094f52", "#06373b", "#042326", "#053236",
      "#08474a", "#0d666b", "#12878c", "#0e676b", "#084145", "#0a5357",
      "#0d686e", "#148f96", "#1eb8bf", "#169499", "#0c5c61", "#0f7075",
      "#117a80", "#19a7ad", "#38d8de", "#1eb3b8", "#0f6e73", "#128085",
      "#094a4f", "#14898f", "#24bfc4", "#54e6eb", "#168d91", "#0b5054",
      "#052a2e", "#09474a", "#12757a", "#1c9ea3", "#094447", "#042326",
      "#021317", "#052226", "#083438", "#0c454a", "#052024", "#021114",
    ],
  },
];

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-white text-slate-900 overflow-x-hidden">
      {/* FIXED TOP AURORA RAINBOW BACKGROUND (matching Home page) */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 w-full h-[620px] pointer-events-none z-0 overflow-hidden"
      >
        <Aurora
          colorStops={["#5227FF", "#7cff67", "#6366f1"]}
          amplitude={2.2}
          blend={0.9}
          height={0.65}
          speed={0.45}
          glow={1.2}
          scale={0.95}
          brightness={1.05}
          opacity={0.7}
          lightMode={true}
          direction="top"
          mouseInteraction={true}
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/25 to-white pointer-events-none" />
      </div>

      {/* FOREGROUND CONTENT */}
      <div className="relative z-10">
        <Navbar />

        <main className="pt-4 pb-0">
          {/* Header */}
          <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center pt-6 pb-4">
            <span className="inline-block rounded-full bg-white/70 backdrop-blur-md px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-700 ring-1 ring-slate-900/10 mb-3 shadow-sm">
              Connect With Garry Digital 360
            </span>
            <h1 className="font-changa text-4xl sm:text-5xl md:text-6xl font-normal tracking-wide text-slate-900 drop-shadow-sm">
              Let&apos;s Build Something Remarkable
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
              Explore our core capabilities below or reach out directly via WhatsApp, email, or phone.
            </p>
          </section>

          {/* 1. TOP 3 SERVICE CARDS: WARP CAROUSEL WITH CARTOON-SHADER ART & SHADED TITLES */}
          <section
            aria-label="Core Services Showcase"
            className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4"
          >
            <div
              className="relative w-full h-[430px] sm:h-[470px] rounded-3xl overflow-hidden"
              style={{
                maskImage:
                  "linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",
              }}
            >
              <WarpCarousel
                cards={SERVICE_WARP_CARDS}
                step={1}
                interval={3.5}
                background="#ffffff"
                warp={0.95}
                ariaLabel="Garry Digital 360 Core Services: Web Development, SEO, 360 Virtual Tours"
                style={{ width: "100%", height: "100%" }}
              />
            </div>
          </section>

          {/* 2. CLOUDY BACKDROP + TRANSPARENT PLASMA-RAY WHATSAPP FORM */}
          <section
            id="contact-form"
            className="relative w-full py-14 sm:py-20 overflow-hidden"
          >
            {/* Billowing Cloudy Shader behind the transparent glass form */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                maskImage:
                  "linear-gradient(180deg, transparent 0%, black 16%, black 84%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(180deg, transparent 0%, black 16%, black 84%, transparent 100%)",
              }}
            >
              <CloudAtlas
                coverage={0.68}
                density={0.85}
                scale={1.0}
                opacity={0.9}
                wind={0.18}
                billow={1.3}
                speed={0.8}
                interactive={true}
                skyColor={[0.72, 0.84, 0.98]}
                cloudColor={[0.96, 0.98, 1.0]}
              />
            </div>

            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <WhatsAppContactForm whatsappNumber="919740044911" />
            </div>
          </section>

          {/* 3. DIRECT COMPANY DETAILS — STRETCHED EDGE-FADED APPLE GLASSMORPHISM BAND */}
          <section aria-label="Direct Contact Details" className="w-full pt-4 pb-16">
            <div
              className="relative w-full py-10 sm:py-12 px-4 sm:px-8 bg-white/40 backdrop-blur-2xl border-y border-white/80 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.07),inset_0_1px_0_0_rgba(255,255,255,0.95)]"
              style={{
                maskImage:
                  "linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",
                WebkitBackdropFilter: "blur(24px)",
              }}
            >
              <div className="mx-auto max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {/* Card 1: Direct Email */}
                  <a
                    href="mailto:garrydigital360@gmail.com"
                    className="group relative flex flex-col justify-between p-6 rounded-2xl bg-white/55 hover:bg-white/80 backdrop-blur-xl border border-white/80 shadow-[0_4px_24px_-6px_rgba(15,23,42,0.06),inset_0_1px_0_0_rgba(255,255,255,0.9)] transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900/5 text-slate-800 border border-slate-900/5">
                        <Mail className="h-4 w-4" />
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900" />
                    </div>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-widest text-slate-400">
                        Email Us
                      </p>
                      <p className="mt-1 text-base font-semibold tracking-tight text-slate-900 break-all">
                        garrydigital360@gmail.com
                      </p>
                    </div>
                  </a>

                  {/* Card 2: Phone & WhatsApp Direct */}
                  <a
                    href="https://wa.me/919740044911"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex flex-col justify-between p-6 rounded-2xl bg-white/55 hover:bg-white/80 backdrop-blur-xl border border-white/80 shadow-[0_4px_24px_-6px_rgba(15,23,42,0.06),inset_0_1px_0_0_rgba(255,255,255,0.9)] transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900/5 text-slate-800 border border-slate-900/5">
                        <PhoneCall className="h-4 w-4" />
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900" />
                    </div>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-widest text-slate-400">
                        WhatsApp &amp; Direct Call
                      </p>
                      <p className="mt-1 text-base font-semibold tracking-tight text-slate-900 tabular-nums">
                        +91 97400 44911
                      </p>
                    </div>
                  </a>

                  {/* Card 3: Studio Location */}
                  <a
                    href="https://maps.google.com/?q=F1-707+Meerut+Sports+City+Supertech+Modipuram+Meerut+250110"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex flex-col justify-between p-6 rounded-2xl bg-white/55 hover:bg-white/80 backdrop-blur-xl border border-white/80 shadow-[0_4px_24px_-6px_rgba(15,23,42,0.06),inset_0_1px_0_0_rgba(255,255,255,0.9)] transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900/5 text-slate-800 border border-slate-900/5">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900" />
                    </div>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-widest text-slate-400">
                        Studio Address
                      </p>
                      <p className="mt-1 text-sm font-medium leading-snug text-slate-900">
                        F1-707, Meerut Sports City, Modipuram, Meerut – 250110
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 4. DARK VINTAGE CINEMATIC ENDING TRANSITION */}
          <section
            aria-label="Closing Chapter"
            className="relative w-full overflow-hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(28,23,20,0.88) 28%, #120e0b 58%, #1c1510 78%, #f7eee2 100%)",
            }}
          >
            {/* Analog vintage film grain & radial dark vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at center, transparent 35%, rgba(0,0,0,0.62) 100%)",
              }}
            />

            <div className="relative z-10 mx-auto max-w-4xl px-6 py-28 sm:py-36 text-center">
              {/* Vintage chapter hairline ornament */}
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent to-amber-200/45" />
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-amber-200/75">
                  Fin · End of Reel
                </span>
                <span className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent to-amber-200/45" />
              </div>

              <p className="font-serif italic text-2xl sm:text-4xl text-amber-50/90 tracking-wide drop-shadow-md">
                &ldquo;Every great brand begins at the end of ordinary.&rdquo;
              </p>

              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.26em] text-stone-400">
                Garry Digital 360 · Meerut · India
              </p>
            </div>
          </section>
        </main>

        {/* SAME FOOTER */}
        <div id="contact" className="w-full">
          <MeadowRiseFooter
            name="Garry Digital 360"
            heading="Transform your startup with *360° digital scale* today."
            subheading="Website development, custom software, targeted ad marketing, virtual 360° tours, SEO, and cinematic video editing."
            cta={{ label: "Contact Us", href: "/contact#contact-form" }}
            tagline="Garry Digital 360 — Accelerating brands through high-impact software and marketing engineering."
            placeholder="Enter your email"
            preset="golden"
          />
        </div>
      </div>
    </div>
  );
}
