import type { ShaderVariant } from "@/components/ui/shader-thumbnail";

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: "Web & Next.js" | "SEO & Growth" | "360° Virtual Tours" | "AI & Engineering";
  readTime: string;
  date: string;
  author: string;
  shaderVariant: ShaderVariant;
  shaderColors: [string, string, string];
  shaderSeed: number;
  takeaways: string[];
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "nextjs-16-subsecond-architecture",
    title: "Next.js App Router & Sub-Second Web Architecture in 2026",
    excerpt:
      "How we engineer modern business platforms with React Server Components, edge caching, and zero-bloat UI for instant Core Web Vitals.",
    category: "Web & Next.js",
    readTime: "6 min read",
    date: "Dec 2026",
    author: "Hardik Yadav",
    shaderVariant: "aurora",
    shaderColors: ["#091326", "#1d4ed8", "#38bdf8"],
    shaderSeed: 1.4,
    takeaways: [
      "Keep heavy data fetching on the server and hydrate only interactive islands.",
      "Pre-render static routes with clean semantic markup for instant first paint.",
      "Pair Next.js with strict Core Web Vitals budgets to turn speed into higher conversions.",
    ],
    content: [
      "Speed is no longer a technical bonus—it directly determines conversion rates and Google search rankings. When a prospective client taps your link on a mobile 4G connection, every hundred milliseconds of main-thread blocking costs real inquiries. At Garry Digital 360, every website begins with a clean Next.js App Router architecture designed from the ground up for sub-second response times.",
      "By keeping heavy data fetching and static content assembly on the server and hydrating only truly interactive islands on the client, pages ship dramatically less JavaScript. Instead of waiting for a monolithic client bundle to parse and execute before anything useful appears on screen, the browser receives clean HTML immediately.",
      "Equally important is visual discipline. Smooth animations should never hijack scrolling or stutter on mid-range phones. We pair GPU-composited transforms, lightweight WebGL shaders that pause cleanly when off-screen, and careful asset sizing so the interface feels effortless.",
      "Combined with strict semantic HTML, structured JSON-LD schema, canonical URLs, and clean metadata per route, your website becomes a fast, reliable sales engine built to scale alongside your business.",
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
    author: "Gaurav Yadav",
    shaderVariant: "caustics",
    shaderColors: ["#042f2e", "#0f766e", "#67e8f9"],
    shaderSeed: 2.7,
    takeaways: [
      "8K HDR 360° panoramas eliminate customer uncertainty before they ever visit.",
      "Direct Google Street View publishing boosts profile dwell time and local trust.",
      "Seamless website iframes turn static landing pages into interactive walkthroughs.",
    ],
    content: [
      "Customers decide whether to visit a showroom, resort, clinic, or campus within seconds of opening Google Maps. Static photos can easily feel staged or incomplete—an interactive 360° walkthrough builds immediate authenticity because visitors can look in every direction themselves.",
      "Our 8K HDR panoramic shoots capture balanced interior and exterior lighting across every room, corridor, and entrance without blind spots. Once stitched, those panoramas publish directly to your Google Business Profile as verified Street View experiences.",
      "More time spent exploring your space sends strong engagement signals to local search algorithms, helping your business stand out ahead of nearby competitors in local pack results.",
      "Beyond Google Maps, the exact same 360° tours embed cleanly onto your website and WhatsApp share links, letting out-of-town guests, patients, or wholesale buyers step inside your venue from anywhere in the world.",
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
    author: "Garry Digital 360 Editorial",
    shaderVariant: "topography",
    shaderColors: ["#1e1b2e", "#db2777", "#fbbf24"],
    shaderSeed: 3.9,
    takeaways: [
      "Build SEO directly into the component and routing architecture from day one.",
      "Use clean dedicated URLs, unique titles, and structured LocalBusiness/FAQ schema.",
      "Align landing pages with genuine local and commercial search intent.",
    ],
    content: [
      "Great visual design means very little if your ideal customers cannot find you when they search. Rather than bolting SEO on as an afterthought after launch, we weave technical SEO into every route, heading, and metadata configuration from day one.",
      "We structure heading hierarchies cleanly, eliminate duplicate meta tags, configure canonical URLs, and integrate LocalBusiness, Article, and FAQ schema so search engines immediately understand your exact services and service areas.",
      "Just as crucial is internal linking and crawl depth. Every service, case study, and insight article lives on a clean, indexable URL with fast server-rendered text so crawlers never hit empty client-side shells.",
      "Paired with consistent Google Business Profile optimization and local authority signals, businesses achieve steady organic lead flow without depending solely on rising paid ad costs.",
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
    author: "Hardik Yadav",
    shaderVariant: "nebula",
    shaderColors: ["#0b0f19", "#6d28d9", "#e879f9"],
    shaderSeed: 5.2,
    takeaways: [
      "Eliminate slow lead response times with instant WhatsApp and CRM routing.",
      "Focus on reliable, maintainable automations over brittle AI demos.",
      "Keep human handoff effortless whenever a prospect is ready to talk.",
    ],
    content: [
      "AI does not need to be overly complicated to create measurable ROI. For most growing businesses, the single biggest revenue leak is slow response times to incoming website and ad inquiries.",
      "By connecting clean web forms and smart intake assistants directly to WhatsApp Business and internal CRM dashboards, your team receives structured, qualified briefs in seconds instead of hunting through scattered emails hours later.",
      "We also build practical workflow automations for appointment reminders, invoice status updates, and internal reporting—freeing founders and operations staff from repetitive manual data entry.",
      "Our rule is simple: every automation must be reliable, transparent, and easy for your team to control without fragile hacks.",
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
    author: "Garry Digital 360 Engineering",
    shaderVariant: "prism",
    shaderColors: ["#0f172a", "#0284c7", "#a7f3d0"],
    shaderSeed: 6.8,
    takeaways: [
      "Replace disconnected spreadsheets and rigid SaaS fees with one tailored hub.",
      "Start with a working live demo so your team validates the workflow early.",
      "Own your codebase, data model, and roadmap with zero per-seat lock-in.",
    ],
    content: [
      "Many companies end up juggling five disconnected spreadsheets and expensive per-seat SaaS subscriptions just to manage daily bookings, staff logs, approvals, and client reporting.",
      "When off-the-shelf software forces your team to change how they work—or charges steep monthly fees as your headcount grows—a focused custom web application quickly pays for itself.",
      "A tailored internal portal or SaaS platform unifies your exact workflow under one fast interface, giving managers real-time dashboards and eliminating manual copy-pasting.",
      "At Garry Digital 360, we start with a working demo first so you can test the flow with your team before full production deployment, ensuring zero guesswork and 100% ownership.",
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
    author: "Gaurav Yadav",
    shaderVariant: "plasma",
    shaderColors: ["#1f1024", "#e11d48", "#fb923c"],
    shaderSeed: 8.1,
    takeaways: [
      "Win attention in the first two seconds with clear visual and spoken hooks.",
      "Pair crisp editing and sound design with structured Meta & Google funnels.",
      "Measure every creative asset against real inquiries, not vanity views.",
    ],
    content: [
      "Attention spans on Instagram Reels, YouTube Shorts, and Meta feeds are measured in fractions of a second. Smooth pacing, crisp sound design, and an unmistakable value proposition in the opening two seconds separate profitable campaigns from wasted ad spend.",
      "Rather than producing generic stock-footage slideshows, we craft narrative cuts that showcase your real space, real product, and real customer proof—often combining on-location visuals with clean motion graphics.",
      "At Garry Digital 360, we pair studio-grade video editing with targeted Meta and Google Ads funnels, retargeting warm viewers directly to fast landing pages or WhatsApp conversations so every creative asset drives measurable inquiries.",
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.id === slug);
}
