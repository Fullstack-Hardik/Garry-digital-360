"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  Compass,
  Film,
  Layers,
  Menu,
  Search,
  Share2,
  TrendingUp,
  X,
} from "lucide-react";

const SERVICES_ITEMS = [
  {
    name: "Website Development",
    desc: "Custom Next.js frontends & high-speed web apps",
    icon: Code2,
    href: "/#services",
  },
  {
    name: "Software Engineering",
    desc: "SaaS platforms, internal portals & automation",
    icon: Layers,
    href: "/#services",
  },
  {
    name: "360° Virtual Tours",
    desc: "Interactive 8K spatial tours for Maps & web",
    icon: Compass,
    href: "/#services",
  },
  {
    name: "Performance Marketing",
    desc: "ROI-driven Google & Meta acquisition funnels",
    icon: TrendingUp,
    href: "/#services",
  },
  {
    name: "Technical SEO",
    desc: "Search architecture, Core Web Vitals & rankings",
    icon: Search,
    href: "/#services",
  },
  {
    name: "Social Media Growth",
    desc: "Editorial brand storytelling & organic reach",
    icon: Share2,
    href: "/#services",
  },
  {
    name: "Video Production & Ads",
    desc: "Cinematic commercial reels & post-production",
    icon: Film,
    href: "/#services",
  },
];

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Works", href: "/works" },
  { label: "Blogs", href: "/blogs" },
  { label: "About", href: "/about" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [servicesOpen, setServicesOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-6 pt-3 pb-1 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "max-w-6xl h-14 px-4 sm:px-5 rounded-full bg-white/75 backdrop-blur-2xl border border-slate-900/[0.08] shadow-[0_10px_35px_-12px_rgba(15,23,42,0.12),inset_0_1px_0_0_rgba(255,255,255,0.9)]"
            : "max-w-7xl h-16 px-4 sm:px-6 rounded-2xl bg-white/45 backdrop-blur-xl border border-white/60 shadow-[0_4px_20px_-8px_rgba(15,23,42,0.05)]"
        }`}
      >
        {/* Minimalist Crafted Brand Mark */}
        <Link href="/" className="group flex items-center gap-2.5 shrink-0">
          <svg
            viewBox="0 0 28 28"
            className="h-6 w-6 text-slate-900 transition-transform duration-500 ease-out group-hover:rotate-45"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.22" />
            <path
              d="M14 3a11 11 0 0 1 11 11"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <circle cx="14" cy="14" r="3.2" fill="currentColor" />
          </svg>
          <span
            className="font-asimovian text-lg sm:text-[1.15rem] font-bold tracking-tight leading-none"
            style={{
              backgroundColor: "#020024",
              backgroundImage:
                "linear-gradient(90deg, rgba(2, 0, 36, 1) 0%, rgba(9, 9, 121, 1) 41%, rgba(0, 212, 255, 1) 96%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              display: "inline-block",
            }}
          >
            Garry Digital 360
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          <Link
            href="/"
            className={`relative px-3 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] transition-colors rounded-full ${
              pathname === "/"
                ? "text-slate-950 bg-slate-900/[0.05]"
                : "text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.03]"
            }`}
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`flex items-center gap-1 px-3 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] transition-colors rounded-full cursor-pointer ${
                servicesOpen
                  ? "text-slate-950 bg-slate-900/[0.05]"
                  : "text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.03]"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 opacity-60 transition-transform duration-300 ${
                  servicesOpen ? "rotate-180 opacity-100" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-1/2 top-full pt-3 -translate-x-1/2 w-[540px]"
                >
                  <div className="rounded-2xl border border-slate-900/[0.08] bg-white/90 p-3 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.16)] backdrop-blur-2xl">
                    <div className="grid grid-cols-2 gap-1">
                      {SERVICES_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setServicesOpen(false)}
                            className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-slate-900/[0.04]"
                          >
                            <Icon
                              className="h-4 w-4 mt-0.5 shrink-0 text-slate-400 group-hover:text-slate-900 transition-colors"
                              strokeWidth={1.6}
                            />
                            <div>
                              <div className="text-[13px] font-medium text-slate-900">
                                {item.name}
                              </div>
                              <div className="text-[11.5px] text-slate-500 leading-snug mt-0.5">
                                {item.desc}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.slice(1).map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] transition-colors rounded-full ${
                  active
                    ? "text-slate-950 bg-slate-900/[0.05]"
                    : "text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.03]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Subtle Studio CTA */}
        <div className="hidden lg:flex items-center">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-[13px] font-medium tracking-[-0.01em] text-white transition-all duration-300 hover:bg-slate-800 hover:shadow-[0_8px_20px_-6px_rgba(15,23,42,0.35)]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:bg-slate-900/[0.05] transition-colors lg:hidden cursor-pointer"
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mx-auto mt-2 max-w-6xl rounded-2xl border border-slate-900/[0.08] bg-white/90 p-4 shadow-xl backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-slate-900/[0.06] text-slate-950"
                        : "text-slate-700 hover:bg-slate-900/[0.04]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-2 mt-2 border-t border-slate-900/[0.06]">
                <div className="px-3 py-1.5 text-[11px] font-medium uppercase tracking-widest text-slate-400">
                  Services
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 mt-1">
                  {SERVICES_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-slate-700 hover:bg-slate-900/[0.04]"
                      >
                        <Icon className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.6} />
                        <span>{item.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 flex items-center justify-center gap-1.5 rounded-full bg-slate-950 py-2.5 text-sm font-medium text-white"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
