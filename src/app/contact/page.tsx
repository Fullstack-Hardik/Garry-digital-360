import type { Metadata } from "next";
import * as React from "react";
import Navbar from "@/components/navbar";
import Aurora from "@/components/ui/Aurora";
import { NexusCloudyContact } from "@/components/ui/nexus-3d-animated-login-futuristic-authentication-ui";
import CloudAtlas from "@/components/ui/cloud-atlas";
import Folder from "@/components/ui/Folder";
import MeadowRiseFooter from "@/components/ui/meadow-rise-footer";
import {
  Code2,
  Compass,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Search,
} from "lucide-react";

function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ig-real" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FD5949" />
          <stop offset="50%" stopColor="#D6249F" />
          <stop offset="100%" stopColor="#285AEB" />
        </linearGradient>
      </defs>
      <rect width="20" height="20" x="2" y="2" rx="5.5" stroke="url(#ig-real)" strokeWidth="2.1" />
      <circle cx="12" cy="12" r="4" stroke="url(#ig-real)" strokeWidth="2.1" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="#D6249F" />
    </svg>
  );
}

function LinkedinIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#0A66C2" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function YoutubeIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#FF0000" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Contact Us | Garry Digital 360 — Web Development, SEO & 360° Virtual Tours",
  description:
    "Connect with Garry Digital 360 for custom Website Development, SEO & Local Google Maps ranking, and 360° Virtual Tour photography. Reach us on WhatsApp or email.",
};

const CORE_PILLARS = [
  {
    tag: "01 · Engineering",
    title: "Web & Software Development",
    description:
      "Fast Next.js websites, custom SaaS portals, CRM dashboards, and clean TypeScript code engineered without shortcuts.",
    deliverables: "Next.js • React • Custom APIs",
    icon: Code2,
    iconBg: "bg-blue-50 text-blue-600 border-blue-200/70",
  },
  {
    tag: "02 · Visibility",
    title: "Technical SEO & Growth",
    description:
      "Search-first architecture, Core Web Vitals optimization, and Google Business ranking built to bring consistent organic leads.",
    deliverables: "Technical SEO • Local Maps • Analytics",
    icon: Search,
    iconBg: "bg-violet-50 text-violet-600 border-violet-200/70",
  },
  {
    tag: "03 · Spatial Media",
    title: "360° Virtual Tours",
    description:
      "8K HDR 360° camera shoots for showrooms, clinics, hotels, and campuses — published directly to Google Street View and your site.",
    deliverables: "8K HDR • Street View • Web Embeds",
    icon: Compass,
    iconBg: "bg-teal-50 text-teal-600 border-teal-200/70",
  },
];

const SOCIAL_LINKS = [
  {
    label: "WhatsApp",
    detail: "+91 97400 44911",
    href: "https://wa.me/919740044911",
    icon: MessageCircle,
    iconColor: "text-[#25D366]",
    badgeBg: "bg-[#25D366]/12 border-[#25D366]/25",
    external: true,
  },
  {
    label: "Email",
    detail: "garrydigital360@gmail.com",
    href: "mailto:garrydigital360@gmail.com",
    icon: Mail,
    iconColor: "text-[#EA4335]",
    badgeBg: "bg-[#EA4335]/10 border-[#EA4335]/20",
    external: false,
  },
  {
    label: "Call",
    detail: "+91 97400 44911",
    href: "tel:+919740044911",
    icon: PhoneCall,
    iconColor: "text-[#0EA5E9]",
    badgeBg: "bg-[#0EA5E9]/10 border-[#0EA5E9]/25",
    external: false,
  },
  {
    label: "Instagram",
    detail: "@garrydigital360",
    href: "https://instagram.com",
    icon: InstagramIcon,
    iconColor: "",
    badgeBg: "bg-pink-50 border-pink-200/70",
    external: true,
  },
  {
    label: "LinkedIn",
    detail: "Garry Digital 360",
    href: "https://linkedin.com",
    icon: LinkedinIcon,
    iconColor: "",
    badgeBg: "bg-[#0A66C2]/10 border-[#0A66C2]/20",
    external: true,
  },
  {
    label: "YouTube",
    detail: "Garry Digital 360",
    href: "https://youtube.com",
    icon: YoutubeIcon,
    iconColor: "",
    badgeBg: "bg-[#FF0000]/10 border-[#FF0000]/20",
    external: true,
  },
  {
    label: "Meerut Studio",
    detail: "F1-707, Meerut Sports City",
    href: "https://maps.google.com/?q=F1-707+Meerut+Sports+City+Supertech+Modipuram+Meerut+250110",
    icon: MapPin,
    iconColor: "text-[#EF4444]",
    badgeBg: "bg-red-50 border-red-200/70",
    external: true,
  },
];

const PRIVACY_ITEMS = [
  {
    title: "Zero Spam",
    description: "Your phone & email are only used for your project discussion.",
  },
  {
    title: "NDA Ready",
    description: "Your business plans, code, and assets stay strictly confidential.",
  },
  {
    title: "Full Ownership",
    description: "You own 100% of your domain, repository, and final production assets.",
  },
];

const WORKING_ITEMS = [
  {
    title: "1. Discovery",
    description: "We understand your goals, audience, and exact workflow first.",
  },
  {
    title: "2. Live Demo",
    description: "We show a working preview early so you never guess what you are getting.",
  },
  {
    title: "3. Launch 360°",
    description: "Clean Next.js build, SEO setup, and Google Maps 360° deployment.",
  },
];

const MESSAGE_ITEMS = [
  {
    title: "Zero Shortcuts",
    description: "No copy-paste templates or bloated plugins—only clean, fast engineering.",
  },
  {
    title: "Honest Pricing",
    description: "Clear milestones and transparent deliverables from day one.",
  },
  {
    title: "Here For You",
    description: "Reliable post-launch updates, support, and long-term partnership.",
  },
];

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-white text-slate-900 overflow-x-hidden">
      {/* FIXED TOP AURORA RAINBOW BACKGROUND */}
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
            <span className="inline-block rounded-full bg-white/75 backdrop-blur-md px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-700 ring-1 ring-slate-900/10 mb-3 shadow-sm">
              Connect With Garry Digital 360
            </span>
            <h1 className="font-changa text-4xl sm:text-5xl md:text-6xl font-normal tracking-wide text-slate-900 drop-shadow-sm">
              Let&apos;s Build Something Remarkable
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
              Reach us directly on WhatsApp, email, or phone — or send a quick project brief below.
            </p>
          </section>

          {/* 1. DIRECT CONTACT & REAL BRAND ICON COLORS (MOVED HIGHER UP) */}
          <section aria-label="Social Media and Direct Contact" className="w-full py-6">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="rounded-3xl bg-white/65 backdrop-blur-2xl border border-white/90 px-4 py-7 sm:px-8 shadow-[0_14px_45px_-15px_rgba(15,23,42,0.08),inset_0_1px_0_0_rgba(255,255,255,0.95)]">
                <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7">
                  {SOCIAL_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        aria-label={`${item.label}: ${item.detail}`}
                        className="group relative flex flex-col items-center rounded-2xl px-3.5 py-2.5 text-slate-700 hover:bg-white/80 hover:text-slate-950 transition-all duration-200"
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-9 w-9 items-center justify-center rounded-xl border ${item.badgeBg} transition-transform duration-200 group-hover:-translate-y-0.5`}
                          >
                            <Icon className={`h-4.5 w-4.5 ${item.iconColor}`} />
                          </span>
                          <div className="text-left">
                            <div className="text-sm font-semibold tracking-tight text-slate-900 leading-tight">
                              {item.label}
                            </div>
                            <div className="text-[11.5px] text-slate-500 group-hover:text-slate-700 transition-colors">
                              {item.detail}
                            </div>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className="google-hover-line mt-2 h-[2px] w-full rounded-full origin-center scale-x-0 opacity-0 transition-all duration-300 ease-out group-hover:scale-x-100 group-hover:opacity-100"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 2. THREE REAL-FEEL GROUNDED CAPABILITY CARDS (NO GIMMICKY ANIMATION) */}
          <section
            aria-label="Core Services"
            className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CORE_PILLARS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="flex flex-col justify-between rounded-3xl bg-white/70 backdrop-blur-xl border border-slate-900/[0.07] p-6 sm:p-7 shadow-[0_12px_36px_-14px_rgba(15,23,42,0.08)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500">
                          {card.tag}
                        </span>
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border ${card.iconBg}`}
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </span>
                      </div>

                      <h2 className="text-xl font-semibold tracking-tight text-slate-900">
                        {card.title}
                      </h2>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-900/[0.06] text-xs font-medium text-slate-500">
                      {card.deliverables}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 3. CLOUDY BACKDROP + CLEAN TRANSPARENT GLASS FORM & 3D ICON ORBIT WITH LOGO */}
          <section
            id="contact-form"
            className="relative w-full py-12 sm:py-16 overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                maskImage:
                  "linear-gradient(180deg, transparent 0%, black 14%, black 86%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(180deg, transparent 0%, black 14%, black 86%, transparent 100%)",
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
                skyColor={[0.78, 0.88, 1.0]}
                cloudColor={[0.98, 0.99, 1.0]}
              />
            </div>

            <div className="relative z-10">
              <NexusCloudyContact whatsappNumber="919740044911" accentColor="#3B82F6" />
            </div>
          </section>

          {/* 4. THREE INTERACTIVE FOLDERS: PRIVACY POLICY, OUR WORKING, OUR MESSAGE */}
          <section
            aria-label="Studio Documents"
            className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6 pb-20"
          >
            <div className="text-center mb-12">
              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-slate-500 mb-2">
                Click Any Folder To Open
              </p>
              <h2 className="font-changa text-3xl sm:text-4xl font-normal tracking-wide text-slate-900">
                How We Work With You
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-8 place-items-center pt-4 pb-8">
              <div className="flex flex-col items-center gap-5">
                <Folder
                  label="Privacy Policy"
                  color="#2563eb"
                  variant="glass"
                  theme="light"
                  size={1.05}
                  items={PRIVACY_ITEMS}
                />
                <p className="text-xs font-medium text-slate-500 text-center max-w-[220px]">
                  Confidentiality, NDA protection &amp; 100% client ownership
                </p>
              </div>

              <div className="flex flex-col items-center gap-5">
                <Folder
                  label="Our Working"
                  color="#7c3aed"
                  variant="glass"
                  theme="light"
                  size={1.05}
                  items={WORKING_ITEMS}
                />
                <p className="text-xs font-medium text-slate-500 text-center max-w-[220px]">
                  Discovery, working demo preview &amp; 360° launch workflow
                </p>
              </div>

              <div className="flex flex-col items-center gap-5">
                <Folder
                  label="Our Message"
                  color="#0d9488"
                  variant="glass"
                  theme="light"
                  size={1.05}
                  items={MESSAGE_ITEMS}
                />
                <p className="text-xs font-medium text-slate-500 text-center max-w-[220px]">
                  Zero shortcuts, honest pricing &amp; long-term support
                </p>
              </div>
            </div>
          </section>

          {/* 5. DARK VINTAGE CINEMATIC ENDING TRANSITION */}
          <section
            aria-label="Closing Chapter"
            className="relative w-full overflow-hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(28,23,20,0.88) 28%, #120e0b 58%, #1c1510 78%, #f7eee2 100%)",
            }}
          >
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

        {/* FOOTER */}
        <div id="contact" className="w-full">
          <MeadowRiseFooter
            name="Garry Digital 360"
            heading="Transform your startup with *360° digital scale* today."
            subheading="Website development, custom software, targeted ad marketing, virtual 360° tours, SEO, and cinematic video editing."
            cta={{ label: "Contact Us", href: "/contact#contact-form" }}
            tagline="Garry Digital 360 — Accelerating brands through high-impact software and marketing engineering."
            placeholder="Enter your email"
            socialTitle="Connect"
            preset="golden"
          />
        </div>
      </div>
    </div>
  );
}
