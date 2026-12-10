"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, Mail, MapPin, PhoneCall } from "lucide-react";

export function ContactDirectInfo() {
  const [copied, setCopied] = useState<"phone" | "email" | null>(null);

  const handleCopy = async (text: string, kind: "phone" | "email") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section aria-label="Direct Contact Details" className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Phone */}
        <div className="flex flex-col justify-between rounded-2xl bg-white/55 backdrop-blur-2xl border border-white/85 p-5 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.08)]">
          <div className="flex items-center gap-2.5 text-slate-500 text-xs font-mono uppercase tracking-wider mb-2">
            <PhoneCall className="h-4 w-4 text-[#0EA5E9]" />
            <span>Phone</span>
          </div>
          <a
            href="tel:+919740044911"
            className="text-base font-semibold text-slate-900 hover:text-blue-700 transition-colors"
          >
            +919740044911
          </a>
          <button
            type="button"
            onClick={() => handleCopy("+919740044911", "phone")}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-900 cursor-pointer w-fit"
          >
            {copied === "phone" ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied === "phone" ? "Number Copied!" : "Copy Number"}</span>
          </button>
        </div>

        {/* Email */}
        <div className="flex flex-col justify-between rounded-2xl bg-white/55 backdrop-blur-2xl border border-white/85 p-5 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.08)]">
          <div className="flex items-center gap-2.5 text-slate-500 text-xs font-mono uppercase tracking-wider mb-2">
            <Mail className="h-4 w-4 text-[#EA4335]" />
            <span>Email</span>
          </div>
          <a
            href="mailto:garrydigital360@gmail.com"
            className="text-base font-semibold text-slate-900 hover:text-blue-700 transition-colors break-all"
          >
            garrydigital360@gmail.com
          </a>
          <button
            type="button"
            onClick={() => handleCopy("garrydigital360@gmail.com", "email")}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-900 cursor-pointer w-fit"
          >
            {copied === "email" ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied === "email" ? "Email Copied!" : "Copy Email"}</span>
          </button>
        </div>

        {/* Location */}
        <div className="flex flex-col justify-between rounded-2xl bg-white/55 backdrop-blur-2xl border border-white/85 p-5 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.08)]">
          <div className="flex items-center gap-2.5 text-slate-500 text-xs font-mono uppercase tracking-wider mb-2">
            <MapPin className="h-4 w-4 text-[#EF4444]" />
            <span>Location</span>
          </div>
          <a
            href="https://share.google/Mi9vQYdw7vqthxo6F"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-slate-900 hover:text-blue-700 transition-colors leading-snug"
          >
            Supertech Modipuram, F1-707, Meerut Sports City, Uttar Pradesh 250110
          </a>
          <a
            href="https://share.google/Mi9vQYdw7vqthxo6F"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-900 w-fit"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
