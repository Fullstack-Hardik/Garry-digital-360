"use client";

import * as React from "react";
import Link from "next/link";
import {
  Code,
  Laptop,
  TrendingUp,
  Glasses,
  Search,
  Share2,
  Video,
  ChevronDown,
  Menu,
  X,
  PhoneCall,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const SERVICES_ITEMS = [
  {
    name: "Website Development",
    desc: "Next.js, high-speed custom frontend & web applications",
    icon: Code,
    color: "text-blue-500",
    bg: "bg-blue-50",
    href: "/#services",
  },
  {
    name: "Softwares Development",
    desc: "Enterprise portals, SaaS, CRM & automation systems",
    icon: Laptop,
    color: "text-indigo-500",
    bg: "bg-indigo-50",
    href: "/#services",
  },
  {
    name: "Marketing",
    desc: "ROI-focused PPC, performance ads & customer acquisition",
    icon: TrendingUp,
    color: "text-rose-500",
    bg: "bg-rose-50",
    href: "/#services",
  },
  {
    name: "Virtual Tours",
    desc: "Interactive 360° virtual spaces for real estate & brands",
    icon: Glasses,
    color: "text-emerald-500",
    bg: "bg-emerald-50",
    href: "/#services",
  },
  {
    name: "SEO",
    desc: "Search engine domination, technical audits & rankings",
    icon: Search,
    color: "text-amber-500",
    bg: "bg-amber-50",
    href: "/#services",
  },
  {
    name: "Social Media",
    desc: "Organic viral reach, brand storytelling & audience engagement",
    icon: Share2,
    color: "text-cyan-500",
    bg: "bg-cyan-50",
    href: "/#services",
  },
  {
    name: "Videos Editing and Ads",
    desc: "Cinematic commercial reels, TikTok/Reels ads & post-production",
    icon: Video,
    color: "text-purple-500",
    bg: "bg-purple-50",
    href: "/#services",
  },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [servicesOpen, setServicesOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20 transition-transform group-hover:scale-105">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span
              className="font-asimovian text-xl font-bold tracking-tight"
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
            <span className="text-[10px] font-medium uppercase tracking-widest text-slate-500">
              Agency & Software Lab
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-7 lg:flex">
          <Link
            href="/"
            className="text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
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
              className="flex items-center gap-1 text-sm font-medium text-slate-700 transition-colors hover:text-blue-600 focus:outline-none"
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180 text-blue-600" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu on hover */}
            {servicesOpen && (
              <div className="absolute left-1/2 top-full mt-2 w-[480px] -translate-x-1/2 rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="grid grid-cols-1 gap-1">
                  {SERVICES_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setServicesOpen(false)}
                        className="group flex items-start gap-3 rounded-xl p-2.5 transition-all hover:bg-slate-50"
                      >
                        <div
                          className={`flex h-9 w-9 flex-none items-center justify-center rounded-lg ${item.bg} ${item.color} transition-transform group-hover:scale-110`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-slate-900 group-hover:text-blue-600">
                            {item.name}
                          </div>
                          <div className="text-xs text-slate-500">
                            {item.desc}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/works"
            className="text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
          >
            Our Works
          </Link>

          <Link
            href="#new"
            className="flex items-center gap-1.5 text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
          >
            <span>New</span>
            <span className="rounded-full bg-blue-100 px-1.5 py-0.2 text-[10px] font-semibold text-blue-700">
              360°
            </span>
          </Link>

          <Link
            href="#blogs"
            className="text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
          >
            Blogs
          </Link>

          <Link
            href="/about"
            className="text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
          >
            About
          </Link>

          <Link
            href="#faqs"
            className="text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
          >
            FAQs
          </Link>

          <Link
            href="/contact"
            className="text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
          >
            Contact
          </Link>
        </nav>

        {/* CTA Button */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-blue-600 hover:shadow-blue-500/20"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>Get A Quote</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 lg:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-slate-200/80 bg-white/95 px-4 pb-6 pt-2 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col space-y-3">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Home
            </Link>

            <div>
              <div className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Our Services
              </div>
              <div className="mt-1 grid grid-cols-1 gap-1 pl-2">
                {SERVICES_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                    >
                      <Icon className={`h-4 w-4 ${item.color}`} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <Link
              href="/works"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Our Works
            </Link>
            <Link
              href="#new"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              New 360° Tours
            </Link>
            <Link
              href="#blogs"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Blogs
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              About Us
            </Link>
            <Link
              href="#faqs"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              FAQs
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Contact
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Book Strategy Call</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
export default Navbar;

