"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import StarBorder from "@/components/ui/StarBorder";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  ChevronDown,
  Code2,
  Compass,
  Film,
  HelpCircle,
  Home,
  Info,
  Layers,
  Mail,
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
    iconColor: "text-blue-600",
    iconBg: "bg-blue-500/10",
    href: "/#services",
  },
  {
    name: "Software Engineering",
    desc: "SaaS platforms, internal portals & automation",
    icon: Layers,
    iconColor: "text-violet-600",
    iconBg: "bg-violet-500/10",
    href: "/#services",
  },
  {
    name: "360° Virtual Tours",
    desc: "Interactive 8K spatial tours for Maps & web",
    icon: Compass,
    iconColor: "text-teal-600",
    iconBg: "bg-teal-500/10",
    href: "/360deg",
  },
  {
    name: "Performance Marketing",
    desc: "ROI-driven Google & Meta acquisition funnels",
    icon: TrendingUp,
    iconColor: "text-rose-600",
    iconBg: "bg-rose-500/10",
    href: "/#services",
  },
  {
    name: "Technical SEO",
    desc: "Search architecture, Core Web Vitals & rankings",
    icon: Search,
    iconColor: "text-sky-600",
    iconBg: "bg-sky-500/10",
    href: "/#services",
  },
  {
    name: "Social Media Growth",
    desc: "Editorial brand storytelling & organic reach",
    icon: Share2,
    iconColor: "text-fuchsia-600",
    iconBg: "bg-fuchsia-500/10",
    href: "/#services",
  },
  {
    name: "Video Production & Ads",
    desc: "Cinematic commercial reels & post-production",
    icon: Film,
    iconColor: "text-amber-600",
    iconBg: "bg-amber-500/10",
    href: "/#services",
  },
];

const NAV_LINKS = [
  { label: "Home", href: "/", icon: Home, iconColor: "text-blue-600", iconBg: "bg-blue-500/12" },
  { label: "Works", href: "/works", icon: Briefcase, iconColor: "text-purple-600", iconBg: "bg-purple-500/12" },
  { label: "360° Tours", href: "/360deg", icon: Compass, iconColor: "text-teal-600", iconBg: "bg-teal-500/12" },
  { label: "Blogs", href: "/blogs", icon: BookOpen, iconColor: "text-amber-600", iconBg: "bg-amber-500/12" },
  { label: "About", href: "/about", icon: Info, iconColor: "text-indigo-600", iconBg: "bg-indigo-500/12" },
  { label: "FAQs", href: "/faqs", icon: HelpCircle, iconColor: "text-emerald-600", iconBg: "bg-emerald-500/12" },
  { label: "Contact", href: "/contact", icon: Mail, iconColor: "text-rose-600", iconBg: "bg-rose-500/12" },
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

  React.useEffect(() => {
    if (!mobileOpen) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-6 pt-3 pb-1">
      <StarBorder
        as="div"
        color="#2563eb"
        trailColor="#38bdf8"
        duration={4}
        direction="clockwise"
        stars={2}
        trailLength={0.35}
        thickness={2}
        radius={scrolled ? 999 : 18}
        glow={0.85}
        hover="lap"
        sparkle={true}
        clickPulse={true}
        theme="dark"
        backgroundColor={scrolled ? "rgba(255, 255, 255, 0.8)" : "rgba(255, 255, 255, 0.68)"}
        textColor="#0f172a"
        borderColor="rgba(15, 23, 42, 0.09)"
        className={`!block !p-0 mx-auto w-full backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "max-w-6xl shadow-[0_10px_35px_-12px_rgba(15,23,42,0.12)]"
            : "max-w-7xl shadow-[0_4px_20px_-8px_rgba(15,23,42,0.06)]"
        }`}
      >
        <div
          className={`flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled ? "h-14 px-4 sm:px-5" : "h-16 px-4 sm:px-6"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center shrink-0"
            aria-label="Garry Digital 360 Home"
          >
            <img
              src="/logo.png"
              alt="Garry Digital 360 Logo"
              className="h-10 w-10 sm:h-11 sm:w-11 object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            <Link
              href="/"
              className={`relative px-3 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] transition-colors rounded-full ${
                pathname === "/"
                  ? "text-slate-950 bg-slate-900/[0.06]"
                  : "text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.04]"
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
                    ? "text-slate-950 bg-slate-900/[0.06]"
                    : "text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.04]"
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
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[520px] z-50"
                  >
                    <div className="rounded-2xl bg-white/95 backdrop-blur-2xl border border-slate-900/[0.08] p-4 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.16)]">
                      <div className="grid grid-cols-2 gap-1.5">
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
                      ? "text-slate-950 bg-slate-900/[0.06]"
                      : "text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.04]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Studio CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-[13px] font-medium tracking-[-0.01em] text-white transition-all duration-300 hover:bg-slate-800 hover:shadow-[0_8px_20px_-6px_rgba(15,23,42,0.35)]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </Link>
          </div>

          {/* Mobile Center Quick Icons: Home, About, Contact */}
          <div className="flex items-center gap-1.5 lg:hidden" aria-label="Quick Links">
            <Link
              href="/"
              aria-label="Home"
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                pathname === "/"
                  ? "bg-slate-900/10 text-slate-950"
                  : "text-slate-600 hover:bg-slate-900/[0.06] hover:text-slate-950"
              }`}
            >
              <Home className="h-[18px] w-[18px]" strokeWidth={1.9} />
            </Link>
            <Link
              href="/about"
              aria-label="About"
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                pathname === "/about"
                  ? "bg-slate-900/10 text-slate-950"
                  : "text-slate-600 hover:bg-slate-900/[0.06] hover:text-slate-950"
              }`}
            >
              <Info className="h-[18px] w-[18px]" strokeWidth={1.9} />
            </Link>
            <Link
              href="/contact"
              aria-label="Contact"
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                pathname === "/contact"
                  ? "bg-slate-900/10 text-slate-950"
                  : "text-slate-600 hover:bg-slate-900/[0.06] hover:text-slate-950"
              }`}
            >
              <Mail className="h-[18px] w-[18px]" strokeWidth={1.9} />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-900 hover:bg-slate-900/[0.06] transition-colors lg:hidden cursor-pointer"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </StarBorder>

      {/* Mobile Side-Opening ChatGPT-Style Blurry Glass Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              onTouchMove={(e) => e.preventDefault()}
              className="fixed inset-0 z-50 bg-slate-950/25 backdrop-blur-lg lg:hidden"
              style={{ WebkitBackdropFilter: "blur(18px)" }}
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              data-lenis-prevent
              className="fixed top-0 right-0 bottom-0 z-50 w-[86vw] max-w-[350px] overflow-y-auto overscroll-contain bg-white/55 pl-12 pr-5 py-5 shadow-2xl backdrop-blur-3xl backdrop-saturate-150 lg:hidden"
              style={{
                WebkitBackdropFilter: "blur(44px) saturate(165%)",
                maskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.28) 14px, rgba(0,0,0,0.78) 32px, black 50px, black 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.28) 14px, rgba(0,0,0,0.78) 32px, black 50px, black 100%)",
              }}
              aria-label="Mobile Navigation"
            >
              <div className="flex items-center justify-between pb-4 mb-3 border-b border-slate-900/[0.08]">
                <span className="font-asimovian text-base font-bold text-slate-900 tracking-tight">
                  Menu
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close Menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/[0.06] text-slate-800 hover:bg-slate-900/10 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="flex flex-col space-y-1.5">
                {NAV_LINKS.map((link) => {
                  const active = pathname === link.href;
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                        active
                          ? "bg-slate-900/[0.08] text-slate-950"
                          : "text-slate-700 hover:bg-slate-900/[0.04]"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${link.iconBg}`}
                      >
                        <Icon className={`h-4 w-4 ${link.iconColor}`} strokeWidth={2} />
                      </span>
                      <span>{link.label}</span>
                    </Link>
                  );
                })}

                <div className="pt-3 mt-3 border-t border-slate-900/[0.08]">
                  <div className="px-3 py-1.5 text-[11px] font-medium uppercase tracking-widest text-slate-400">
                    Services
                  </div>
                  <div className="grid grid-cols-1 gap-1 mt-1">
                    {SERVICES_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium text-slate-700 hover:bg-slate-900/[0.04]"
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${item.iconBg}`}
                          >
                            <Icon className={`h-3.5 w-3.5 ${item.iconColor}`} strokeWidth={2} />
                          </span>
                          <span>{item.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-4 flex items-center justify-center gap-1.5 rounded-full bg-slate-950 py-2.5 text-sm font-medium text-white shadow-md"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
