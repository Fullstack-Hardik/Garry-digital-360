import * as React from "react";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Aurora from "@/components/ui/Aurora";
import MeadowRiseFooter from "@/components/ui/meadow-rise-footer";

export interface PolicySection {
  id: string;
  number: string;
  title: string;
  points: string[];
}

export const GARRY_POLICY_SECTIONS: PolicySection[] = [
  {
    id: "client-discovery",
    number: "01",
    title: "Client Discovery, Meeting & Accurate Information",
    points: [
      "Every project begins with a direct consultation where we meet the client, understand their business model, and analyze their goals before writing a single line of code.",
      "To build and register your digital presence properly, the client must provide accurate legal details including verified name, business place/address, contact information, and brand assets.",
      "Development begins only after the proposal, scope, and deliverables are reviewed, clarified, and mutually approved.",
    ],
  },
  {
    id: "transparent-pricing",
    number: "02",
    title: "Dynamic & Transparent Project Pricing",
    points: [
      "Garry Digital 360 does not use a single fixed flat price for websites or custom software.",
      "Final project pricing depends on website density, total pages, custom features, third-party integrations, and the exact services included in your build.",
      "Every cost breakdown is shared transparently in the project proposal prior to starting development.",
    ],
  },
  {
    id: "refund-policy",
    number: "03",
    title: "Strictly Non-Refundable Policy",
    points: [
      "Once a project or service engagement begins and payment is made, strictly no refunds will be issued under any circumstances.",
      "We are committed to delivering high-quality websites, technical SEO, security best practices, and reliable engineering—however, all payments are final and non-refundable.",
    ],
  },
  {
    id: "third-party-costs",
    number: "04",
    title: "Third-Party Services, Hosting, Cloud & Storage Costs",
    points: [
      "Any paid third-party services, APIs, domains, deployment platforms, hosting, cloud infrastructure, or storage services required for the project—either at launch or added in the future—must be paid directly by the client. Garry Digital 360 does not cover recurring third-party service fees.",
      "For projects built on free-tier infrastructure, we configure reliable free database and backend alternatives. However, if user traffic grows beyond free-tier limits or third-party providers update their pricing/policies, the client is responsible for upgrading and paying the applicable charges.",
    ],
  },
  {
    id: "waterfall-changes",
    number: "05",
    title: "Waterfall Workflow & Change Request Policy",
    points: [
      "We execute projects in a structured waterfall workflow so the client can review progress step by step at each milestone.",
      "During active development and pre-launch production, the client may request major or minor changes so the final product matches their vision.",
      "Once the website is deployed/hosted and the client confirms and approves that the website is complete, major structural or feature changes are no longer included and will be quoted separately.",
    ],
  },
  {
    id: "maintenance-downtime",
    number: "06",
    title: "Maintenance Scope & Downtime Resolution",
    points: [
      "Ongoing maintenance covers bug fixes and minor content/UI adjustments only. Any major redesigns, new modules, or structural additions are billed separately.",
      "If a live website experiences unexpected downtime, server issues, or stops working due to external/platform factors, diagnosing and restoring it may take up to one week (7 days). While we do not guarantee instant recovery, we always put in our best effort to resolve issues as quickly as possible.",
    ],
  },
  {
    id: "360-virtual-tours",
    number: "07",
    title: "360° Virtual Tour Site Inspection Policy",
    points: [
      "For every 360° virtual tour project, our team conducts a site inspection first to evaluate the physical space, lighting, and layout.",
      "The total number of panoramic shots, angles, hotspots, and shoot scope is decided after inspecting the location.",
    ],
  },
  {
    id: "timelines-delays",
    number: "08",
    title: "Client Cooperation & Delivery Timelines",
    points: [
      "When our team requests information, feedback, credentials, or approvals from the client, the client must provide them in a timely manner.",
      "Garry Digital 360 is not responsible for delivery delays caused by late client responses or missing materials.",
    ],
  },
  {
    id: "data-privacy-conduct",
    number: "09",
    title: "Data Privacy, Security & Mutual Respect",
    points: [
      "We keep all client data, credentials, and business information strictly safe and confidential. We never sell or misuse user data.",
      "We treat every client with respect and professionalism, and we expect mutual respect, clear communication, and understanding of technical and operational circumstances in return.",
    ],
  },
];

export function PolicyDocument({
  eyebrow,
  title,
  subtitle,
  activeTab,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  activeTab: "privacy" | "terms";
}) {
  return (
    <div className="relative min-h-screen bg-white text-slate-900 overflow-x-hidden">
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 w-full h-[560px] pointer-events-none z-0 overflow-hidden"
      >
        <Aurora
          colorStops={["#5227FF", "#7cff67", "#6366f1"]}
          amplitude={2.0}
          blend={0.85}
          height={0.6}
          speed={0.4}
          glow={1.1}
          scale={0.95}
          brightness={1.05}
          opacity={0.65}
          lightMode={true}
          direction="top"
          mouseInteraction={true}
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-white pointer-events-none" />
      </div>

      <div className="relative z-10">
        <Navbar />

        <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-10 pb-24">
          <header className="text-center mb-12">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-slate-500 mb-3">
              {eyebrow}
            </p>
            <h1 className="font-sans text-4xl sm:text-5xl font-normal tracking-[-0.028em] text-slate-900">
              {title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
              {subtitle}
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur-xl border border-slate-900/10 p-1 shadow-sm">
              <Link
                href="/privacy-policy"
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  activeTab === "privacy"
                    ? "bg-slate-950 text-white"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                Privacy &amp; Data Policy
              </Link>
              <Link
                href="/terms"
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  activeTab === "terms"
                    ? "bg-slate-950 text-white"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                Terms, Refund &amp; Workflow
              </Link>
            </div>
          </header>

          <div className="space-y-6">
            {GARRY_POLICY_SECTIONS.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                className="rounded-3xl bg-white/75 backdrop-blur-2xl border border-slate-900/[0.08] p-6 sm:p-8 shadow-[0_12px_36px_-14px_rgba(15,23,42,0.08)]"
              >
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="font-mono text-xs font-semibold text-blue-700">
                    {sec.number}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                    {sec.title}
                  </h2>
                </div>
                <ul className="space-y-2.5 text-[15px] leading-relaxed text-slate-700">
                  {sec.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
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
