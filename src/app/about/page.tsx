import * as React from "react";
import Navbar from "@/components/navbar";
import Aurora from "@/components/ui/Aurora";
import MeadowRiseFooter from "@/components/ui/meadow-rise-footer";
import CairnAgentsLanding from "@/components/ui/cairn-agents-landing";
import { AboutLanyardIntro } from "@/components/about/about-lanyard-intro";
import { TornPortraitScroll, type TornItem } from "@/components/ui/torn-portrait-scroll";

const TEAM_MEMBERS: TornItem[] = [
  {
    title: "Gaurav Yadav — Founder",
    body: "Founder & 360° Virtual Tour Specialist at Garry Digital 360. Leading Google Street View trusted photography, local SEO visibility, and transparent client demos across Meerut, Delhi NCR, and Pan-India.",
    photo: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=900&q=85",
    paper: "#c9d6ff",
    card: {
      title: "Gaurav Yadav · Leadership",
      rows: ["Google Street View 360° Expert", "Local SEO & Growth Strategist", "Direct Client Demo & Support"],
    },
  },
  {
    title: "Hardik Yadav — Co-Founder & Tech Lead",
    body: "Full-Stack Software & Next.js Architect at Garry Digital 360. Engineering sub-second websites, custom SaaS portals, CRM dashboards, and interactive 3D/WebGL experiences with zero shortcuts.",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=85",
    paper: "#f3d9a6",
    card: {
      title: "Hardik Yadav · Engineering",
      rows: ["Next.js, React & TypeScript", "Custom SaaS & Automation", "WebGL & 3D Interactive UI"],
    },
  },
];

export const metadata = {
  alternates: { canonical: "/about" },
  title: "About | Garry Digital 360",
  description:
    "Garry Digital 360 — 360° Virtual Tour Camera Photoshoots, SEO-based Website Development, Personal Softwares, Digital Marketing, Ads & Video Editing.",
};

export default function AboutPage() {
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
        <AboutLanyardIntro />
        <main>
          <CairnAgentsLanding
            brand="Garry Digital 360"
            palette={{ bg: "transparent" }}
            nav={[]}
            login={null}
            action={{ label: "Get a Quote", href: "/contact" }}
            volumes={["1 Website", "Web + SEO", "Web + 360° Tour", "Full 360° Growth"]}
            footer={null}
            announcement={null}
            liveCalls={null}
            logos={[]}
            call={null}
            quotes={null}
            style={
              {
                "--cnl-serif": "var(--font-geist-sans), sans-serif",
                "--cnl-sans": "var(--font-geist-sans), sans-serif",
                "--cnl-mono": "var(--font-geist-mono), monospace",
              } as React.CSSProperties
            }
            title={"Precision digital craft.\nBuilt on trust."}
            subtitle="We specialize in 360° virtual tour camera photoshoots, SEO-first websites, personal softwares, digital marketing, and ads & video editing—with zero shortcuts and budget-friendly pricing."
            primaryAction={{ label: "Start a project", href: "/contact" }}
          scenarios={[
            {
              label: "360° Virtual Tours",
              alert:
                "Need an authentic 360° camera photoshoot for your space or showroom?",
              reply:
                "We shoot with precision 360° cameras and latest tech—giving your customers a real, interactive walkthrough.",
              voice: "We want clients to explore our space online first.",
            },
            {
              label: "Web & Software",
              alert:
                "Looking for a trusted, SEO-based website or personal software?",
              reply:
                "Built on the latest trending technologies—no jugaad, no fake content, no harmful shortcuts. Clean, fast, and budget-friendly.",
              voice: "Understand our business first, then show us a demo.",
            },
            {
              label: "Marketing & Video",
              alert:
                "Want digital marketing, SEO, and ads & video editing that actually convert?",
              reply:
                "We align closely with your business goals to run targeted ads, boost SEO, and edit high-impact videos.",
              voice: "We need reliable service and ongoing maintenance.",
            },
          ]}
          canvas={{
            kicker: "How we work",
            heading: "Understand first.\nDemo next. Build with trust.",
            title: "Our 4-step process",
            text: "We never rush into code or shoots. We understand your business in detail, show you a working demo, build with the latest technology, and back it with reliable service and maintenance.",
            steps: [
              {
                title: "Understand Business",
                text: "We listen closely and study your business, audience, and budget before proposing anything.",
                panel: "create",
              },
              {
                title: "Live Demo",
                text: "We present a clear demo so you see the direction and quality before full production begins.",
                panel: "policies",
              },
              {
                title: "Precision Build & SEO",
                text: "Latest trending tech, SEO-based architecture, 360° shoots, or custom software—zero jugaad or fake content.",
                panel: "simulate",
              },
              {
                title: "Service & Maintenance",
                text: "Dedicated post-launch support, updates, and ongoing maintenance you can trust.",
                panel: "deploy",
              },
            ],
            policies: [
              { id: "no-jugaad", title: "Zero Jugaad", text: "Clean architecture, no shortcuts", on: true },
              { id: "no-fake", title: "No Fake Content", text: "100% authentic & safe builds", on: true },
              { id: "seo-first", title: "SEO-Based Build", text: "Latest trending web standards", on: true },
              { id: "budget", title: "Budget Friendly", text: "Transparent & fair pricing", on: true },
            ],
            personas: [
              "Showroom & Retail",
              "Hotels & Restaurants",
              "Growing SMEs",
            ],
            intents: [
              "360° Virtual Tour Shoot",
              "SEO Website Build",
              "Personal Software",
              "Ads & Video Editing",
            ],
            channels: [
              { id: "web", label: "Website & SEO", detail: "Next.js & trending tech", on: true },
              { id: "maps", label: "Google Maps 360°", detail: "8K HDR virtual tours", on: true },
              { id: "ads", label: "Meta & Google Ads", detail: "Targeted campaigns & video", on: true },
            ],
            samples: [
              { name: "business-brief.pdf", size: 180 },
              { name: "360-shoot-plan.pdf", size: 240 },
              { name: "seo-checklist.md", size: 42 },
            ],
          }}
          stats={{
            kicker: "Why Garry Digital 360",
            title: "Honest work, latest technology",
            items: [
              {
                value: 360,
                suffix: "°",
                label: "Virtual Tour Shoots",
                note: "Precision camera photoshoots & walkthroughs",
              },
              {
                value: 100,
                suffix: "%",
                label: "Clean & Trusted",
                note: "No jugaad, no fake content, no harmful code",
              },
              {
                value: 24,
                suffix: "/7",
                label: "Service & Maintenance",
                note: "Reliable support & budget-friendly plans",
              },
            ],
          }}
          cta={{
            kicker: "Garry Digital 360",
            title: "Let's understand your business first.",
            text: "Book a demo with us for 360° virtual tours, SEO-based websites, personal softwares, digital marketing, or ads & video editing.",
            action: "Request a demo",
            assurances: [
              "Demo before full build",
              "Zero fake content or shortcuts",
              "Budget-friendly & maintained",
            ],
          }}
        />

          {/* TEAM SECTION: GAURAV YADAV & HARDIK YADAV */}
          <section aria-label="Our Leadership Team" className="bg-white pt-16 pb-8">
            <div className="mx-auto max-w-7xl px-6 md:px-10 mb-6">
              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-slate-500 mb-2">
                Meet The Team
              </p>
              <h2 className="font-sans text-3xl sm:text-5xl font-normal tracking-[-0.028em] text-slate-900">
                Built by Gaurav Yadav &amp; Hardik Yadav
              </h2>
            </div>
            <TornPortraitScroll items={TEAM_MEMBERS} />
          </section>
        </main>
        <div id="contact" className="w-full">
          <MeadowRiseFooter
            name="Garry Digital 360"
            heading="Transform your startup with *360° digital scale* today."
            subheading="Custom websites, scalable software, 8K 360° virtual tours, technical SEO, and high-converting video & ad campaigns."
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
