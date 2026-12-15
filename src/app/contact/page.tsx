import type { Metadata } from "next";
import * as React from "react";
import Navbar from "@/components/navbar";
import Aurora from "@/components/ui/Aurora";
import { WarpCarousel, type WarpCard } from "@/components/ui/warp-carousel";
import { NexusCloudyContact } from "@/components/ui/nexus-3d-animated-login-futuristic-authentication-ui";
import CloudAtlas from "@/components/ui/cloud-atlas";
import Folder from "@/components/ui/Folder";
import MeadowRiseFooter from "@/components/ui/meadow-rise-footer";

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="#25D366" />
      <path
        fill="#FFFFFF"
        d="M22.9 18.8c-.35-.18-2.06-1.02-2.38-1.13-.32-.12-.55-.18-.79.17-.23.35-.9 1.13-1.11 1.36-.2.23-.4.26-.75.09-.35-.18-1.46-.54-2.79-1.72-1.03-.92-1.73-2.06-1.93-2.41-.2-.35-.02-.54.15-.71.16-.16.35-.41.52-.61.18-.2.24-.35.35-.58.12-.23.06-.44-.03-.62-.09-.18-.79-1.9-1.08-2.6-.28-.68-.57-.59-.79-.6h-.67c-.23 0-.61.09-.93.44-.32.35-1.22 1.19-1.22 2.9 0 1.71 1.25 3.37 1.42 3.6.18.23 2.45 3.74 5.93 5.24.83.36 1.48.57 1.98.73.83.26 1.59.22 2.19.13.67-.1 2.06-.84 2.35-1.66.29-.81.29-1.51.2-1.66-.09-.15-.32-.23-.67-.41Z"
      />
    </svg>
  );
}

function GmailIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M2 6.5V18a2 2 0 0 0 2 2h2.5V11.2L12 15.3l5.5-4.1V20H20a2 2 0 0 0 2-2V6.5c0-1.45-1.63-2.29-2.8-1.44L17.5 6.3 12 10.4 6.5 6.3 4.8 5.06C3.63 4.21 2 5.05 2 6.5Z" fill="#FFFFFF" />
      <path d="M2 18V8.5l4.5 3.35V20H4a2 2 0 0 1-2-2Z" fill="#4285F4" />
      <path d="M22 18V8.5l-4.5 3.35V20H20a2 2 0 0 0 2-2Z" fill="#34A853" />
      <path d="M17.5 11.85V6.3l2.2-1.64A1.75 1.75 0 0 1 22 6.06V8.5l-4.5 3.35Z" fill="#FBBC04" />
      <path d="M2 8.5V6.06a1.75 1.75 0 0 1 2.3-1.4L6.5 6.3l5.5 4.1 5.5-4.1v5.55L12 15.95 6.5 11.85 2 8.5Z" fill="#EA4335" />
      <path d="M2 6.06V8.5l4.5 3.35V6.3L4.3 4.66A1.75 1.75 0 0 0 2 6.06Z" fill="#C5221F" />
    </svg>
  );
}

function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="6" fill="#0EA5E9" />
      <path
        d="M16.6 14.55c-.84 0-1.65-.13-2.41-.38a.76.76 0 0 0-.77.18l-1.52 1.14a11.35 11.35 0 0 1-4.89-4.89l1.11-1.49a.75.75 0 0 0 .19-.78A7.6 7.6 0 0 1 7.93 5.9a.75.75 0 0 0-.75-.75H5.25A.75.75 0 0 0 4.5 5.9c0 6.96 5.64 12.6 12.6 12.6a.75.75 0 0 0 .75-.75v-1.95a.75.75 0 0 0-.75-.75h-.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function GoogleMapsIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 1.74.5 3.37 1.41 4.84l5.59 8.16 5.59-8.16C18.5 12.37 19 10.74 19 9c0-3.87-3.13-7-7-7Z" fill="#EA4335" />
      <path d="M12 2a7 7 0 0 0-7 7c0 1.45.44 2.81 1.2 3.96L12 6.5V2Z" fill="#4285F4" />
      <path d="M12 6.5 6.2 12.96c.35.53.78 1.07 1.26 1.66L12 10.2V6.5Z" fill="#FBBC04" />
      <path d="M12 10.2 7.46 14.62 12 22l4.54-7.38L12 10.2Z" fill="#34A853" />
      <circle cx="12" cy="9" r="2.7" fill="#FFFFFF" />
    </svg>
  );
}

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
  alternates: { canonical: "/contact" },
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

const SOCIAL_LINKS = [
  {
    label: "WhatsApp",
    detail: "+91 97400 44911",
    href: "https://wa.me/919740044911",
    icon: WhatsAppIcon,
    iconColor: "",
    external: true,
  },
  {
    label: "Email",
    detail: "garrydigital360@gmail.com",
    href: "mailto:garrydigital360@gmail.com",
    icon: GmailIcon,
    iconColor: "",
    external: false,
  },
  {
    label: "Call",
    detail: "+91 97400 44911",
    href: "tel:+919740044911",
    icon: PhoneIcon,
    iconColor: "",
    external: false,
  },
  {
    label: "Instagram",
    detail: "@garrydigital360",
    href: "https://instagram.com",
    icon: InstagramIcon,
    iconColor: "",
    external: true,
  },
  {
    label: "LinkedIn",
    detail: "Garry Digital 360",
    href: "https://linkedin.com",
    icon: LinkedinIcon,
    iconColor: "",
    external: true,
  },
  {
    label: "YouTube",
    detail: "Garry Digital 360",
    href: "https://youtube.com",
    icon: YoutubeIcon,
    iconColor: "",
    external: true,
  },
  {
    label: "Meerut Studio",
    detail: "F1-707, Meerut Sports City",
    href: "https://maps.google.com/?q=F1-707+Meerut+Sports+City+Supertech+Modipuram+Meerut+250110",
    icon: GoogleMapsIcon,
    iconColor: "",
    external: true,
  },
];

const PRIVACY_ITEMS = [
  {
    title: "Zero Spam Guarantee",
    description:
      "Your phone number and email are used strictly for your project discussion. We never sell, share, or add your contact details to marketing lists.",
  },
  {
    title: "Strict NDA Protection",
    description:
      "Every business idea, codebase, database credential, and 360° shoot asset stays confidential under our standard non-disclosure workflow.",
  },
  {
    title: "100% Client Ownership",
    description:
      "Upon completion, you retain complete ownership of your domain, GitHub repository, Google Street View tours, and production assets.",
  },
];

const WORKING_ITEMS = [
  {
    title: "1. Understand First",
    description:
      "We begin by mapping your business model, target customers, and local market so every line of code serves a measurable goal.",
  },
  {
    title: "2. Live Working Demo",
    description:
      "Before locking anything in, we share an interactive staging preview so you can test the UI, speed, and user flow with your team.",
  },
  {
    title: "3. Launch & 360° Scale",
    description:
      "We deploy your Next.js platform, configure Technical SEO schema, and publish 8K 360° tours directly to Google Maps.",
  },
];

const MESSAGE_ITEMS = [
  {
    title: "No Shortcuts or Templates",
    description:
      "We hand-craft fast, custom Next.js and software architectures—zero bloated page builders or copy-paste templates.",
  },
  {
    title: "Transparent Milestones",
    description:
      "Every engagement has clear deliverables, fixed timelines, and upfront pricing with zero hidden fees or surprise add-ons.",
  },
  {
    title: "Long-Term Partnership",
    description:
      "From post-launch updates and SEO tuning to new feature releases and ad campaigns, we stay available as your dedicated tech team.",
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
          <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center pt-6 pb-2">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-slate-500 mb-3">
              Connect With Garry Digital 360
            </p>
            <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.028em] leading-[1.08] text-slate-900">
              Let&apos;s Build Something Remarkable
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
              Send your project brief below or reach out directly on WhatsApp, email, or phone.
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

          {/* 2. CLOUDY BACKDROP + CLEAN TRANSPARENT GLASS FORM & 3D ICON ORBIT WITH LOGO */}
          <section
            id="contact-form"
            className="relative w-full py-10 sm:py-14 overflow-hidden"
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

          {/* 2. LARGE REAL BRAND SOCIAL ICONS */}
          <section aria-label="Social Media and Direct Contact" className="w-full py-6 sm:py-8">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      title={`${item.label} — ${item.detail}`}
                      aria-label={`${item.label}: ${item.detail}`}
                      className="group relative flex flex-col items-center p-2 transition-transform duration-300 hover:-translate-y-1.5 hover:scale-110"
                    >
                      <Icon className={`h-9 w-9 sm:h-10 sm:w-10 shrink-0 drop-shadow-sm ${item.iconColor}`} />
                      <span
                        aria-hidden="true"
                        className="google-hover-line mt-2.5 h-[2.5px] w-full rounded-full origin-center scale-x-0 opacity-0 transition-all duration-300 ease-out group-hover:scale-x-100 group-hover:opacity-100"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. THREE INTERACTIVE FOLDERS: PRIVACY POLICY, OUR WORKING, OUR MESSAGE */}
          <section
            aria-label="Studio Documents"
            className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6 pb-20"
          >
            <div className="text-center mb-12">
              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-slate-500 mb-2">
                Click Any Folder To Open
              </p>
              <h2 className="font-sans text-3xl sm:text-4xl font-normal tracking-[-0.025em] text-slate-900">
                How We Work With You
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-10 place-items-center pt-6 pb-10">
              <div className="flex flex-col items-center gap-5">
                <Folder
                  label="Privacy Policy"
                  color="#2563eb"
                  variant="glass"
                  theme="light"
                  size={1.2}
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
                  size={1.2}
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
                  size={1.2}
                  items={MESSAGE_ITEMS}
                />
                <p className="text-xs font-medium text-slate-500 text-center max-w-[220px]">
                  Zero shortcuts, honest pricing &amp; long-term support
                </p>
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
            subheading="Custom websites, scalable software, 8K 360° virtual tours, technical SEO, and high-converting video & ad campaigns."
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
