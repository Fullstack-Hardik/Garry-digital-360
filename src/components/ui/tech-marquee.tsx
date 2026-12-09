"use client";

import React from "react";

interface TechItem {
  name: string;
  icon: React.ReactNode;
}

const TECH_ITEMS: TechItem[] = [
  {
    name: "Next.js",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-14 sm:w-14" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" fill="#0F172A" />
        <path
          d="M16.95 17.75L9.7 8.4H8.25v7.2h1.22V9.98l6.47 8.48c.35-.21.69-.45 1.01-.71z"
          fill="#FFFFFF"
        />
        <rect x="14.55" y="8.4" width="1.2" height="6.2" fill="url(#tm-nextjs-grad)" />
        <defs>
          <linearGradient id="tm-nextjs-grad" x1="15.15" y1="8.4" x2="15.15" y2="14.6" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    name: "React",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-14 sm:w-14" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.15" fill="#0EA5E9" />
        <g stroke="#0EA5E9" strokeWidth="1.35">
          <ellipse cx="12" cy="12" rx="10" ry="3.8" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
        </g>
      </svg>
    ),
  },
  {
    name: "Vite",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-14 sm:w-14" fill="none" aria-hidden="true">
        <path
          d="M21.4 4.2L12.5 20.1c-.22.39-.78.39-1 0L2.6 4.2c-.24-.43.11-.95.59-.86l8.8 1.57c.08.01.16.01.24 0l8.58-1.57c.48-.09.83.43.59.86z"
          fill="url(#tm-vite-a)"
        />
        <path
          d="M16.1 2.6L9.9 3.82a.35.35 0 00-.28.32l-.38 6.42a.35.35 0 00.43.36l1.73-.4c.16-.04.31.1.27.27l-.51 2.52c-.04.17.12.31.29.26l1.07-.32c.17-.05.32.09.28.26l-.82 3.96c-.05.25.28.38.42.16l.1-.15 5.14-10.26c.09-.17-.06-.37-.25-.33l-1.78.34c-.17.03-.31-.12-.26-.29l1.16-4.01c.05-.17-.1-.33-.27-.3z"
          fill="url(#tm-vite-b)"
        />
        <defs>
          <linearGradient id="tm-vite-a" x1="3" y1="3" x2="18" y2="20" gradientUnits="userSpaceOnUse">
            <stop stopColor="#41D1FF" />
            <stop offset="1" stopColor="#BD34FE" />
          </linearGradient>
          <linearGradient id="tm-vite-b" x1="12" y1="2.5" x2="13" y2="18" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFEA83" />
            <stop offset="0.1" stopColor="#FFDD35" />
            <stop offset="1" stopColor="#FFA800" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    name: "TypeScript",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-14 sm:w-14" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#3178C6" />
        <path
          d="M13.2 12.1H10.9V18H9.25v-5.9H7v-1.4h6.2v1.4zm1.1 4.1c.48.29 1.13.48 1.8.48.72 0 1.15-.29 1.15-.74 0-.42-.33-.65-1.2-.96-1.2-.42-1.92-1.05-1.92-2.12 0-1.22 1.01-2.1 2.55-2.1.76 0 1.37.16 1.79.36l-.39 1.32c-.31-.15-.79-.32-1.42-.32-.66 0-1.02.31-1.02.67 0 .42.38.62 1.29.96 1.24.46 1.83 1.1 1.83 2.13 0 1.23-.96 2.18-2.72 2.18-.82 0-1.63-.21-2.06-.46l.32-1.42z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: "JavaScript",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-14 sm:w-14" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#F7DF1E" />
        <path
          d="M12.95 16.5c.26.47.62.82 1.25.82.55 0 .9-.27.9-.65 0-.45-.36-.61-.96-.87l-.33-.14c-.95-.4-1.58-.91-1.58-1.98 0-.99.75-1.74 1.93-1.74.84 0 1.44.29 1.87 1.05l-1.02.66c-.23-.4-.47-.56-.85-.56-.39 0-.63.24-.63.56 0 .39.25.55.81.79l.33.14c1.12.48 1.75.97 1.75 2.07 0 1.19-.93 1.84-2.18 1.84-1.22 0-2.01-.58-2.4-1.35l1.11-.64zm-4.53.12c.19.34.37.63.79.63.4 0 .66-.16.66-.77v-4.16h1.23v4.18c0 1.27-.74 1.85-1.83 1.85-.98 0-1.55-.51-1.84-1.12l.99-.61z"
          fill="#111827"
        />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-14 sm:w-14" fill="none" aria-hidden="true">
        <path
          d="M12 5.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98.99 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 6.66 14.48 5.5 12 5.5zM7 11.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98.99 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35-.98-.99-2.12-2.15-4.6-2.15z"
          fill="#06B6D4"
        />
      </svg>
    ),
  },
  {
    name: "HTML5",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-14 sm:w-14" fill="none" aria-hidden="true">
        <path d="M4 3h16l-1.45 16.2L12 21l-6.55-1.8L4 3z" fill="#E34F26" />
        <path d="M12 4.3v15.3l5.3-1.46L18.5 4.3H12z" fill="#EF652A" />
        <path
          d="M12 9.4H8.6l-.22-2.2H12V5.1H6.2l.58 6.4H12V9.4zm0 5.4l-2.8-.75-.18-2H6.9l.33 3.7L12 17v-2.2z"
          fill="#EBEBEB"
        />
        <path
          d="M12 9.4v2.1h2.9l-.27 2.55-2.63.7V17l4.75-1.32.56-6.28H12zm0-4.3v2.1h5.6l.19-2.1H12z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: "CSS3",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-14 sm:w-14" fill="none" aria-hidden="true">
        <path d="M4 3h16l-1.45 16.2L12 21l-6.55-1.8L4 3z" fill="#1572B6" />
        <path d="M12 4.3v15.3l5.3-1.46L18.5 4.3H12z" fill="#33A9DC" />
        <path
          d="M12 9.4H8.4l-.2-2.1H12V5.1H6.2l.58 6.4H12V9.4zm0 5.4l-2.8-.75-.18-2H6.9l.33 3.7L12 17v-2.2z"
          fill="#EBEBEB"
        />
        <path
          d="M12 9.4v2.1h2.9l-.27 2.55-2.63.7V17l4.75-1.32.56-6.28H12zm0-4.3v2.1h5.6l.19-2.1H12z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: "MongoDB",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-14 sm:w-14" fill="none" aria-hidden="true">
        <path
          d="M12.3 2.2s4.7 4.4 4.7 10.1c0 4.2-2.7 7-4.2 8.1l-.4 1.6h-.8l-.3-1.6C9.7 19.3 7 16.5 7 12.3 7 6.6 11.7 2.2 12 2l.3.2z"
          fill="#47A248"
        />
        <path
          d="M12 2v18.4c1.5-1.1 5-3.9 5-8.1C17 6.6 12.3 2.2 12 2z"
          fill="#59B459"
        />
        <path d="M11.6 11.5h.8v10.5h-.8z" fill="#3B873C" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-14 sm:w-14" fill="none" aria-hidden="true">
        <path d="M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1L12 2.2z" fill="#539E43" />
        <path d="M12 2.2v19.6l8.5-4.9V7.1L12 2.2z" fill="#68B857" fillOpacity="0.45" />
        <circle cx="12" cy="12" r="3.4" fill="#FFFFFF" fillOpacity="0.92" />
      </svg>
    ),
  },
  {
    name: "Python",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-14 sm:w-14" fill="none" aria-hidden="true">
        <path
          d="M11.9 2C7.4 2 7.7 3.95 7.7 3.95l.01 2.02h4.27v.61H5.97S3 6.24 3 10.74c0 4.5 2.5 4.34 2.5 4.34h1.49v-2.09s-.08-2.5 2.46-2.5h4.24s2.38.04 2.38-2.3V4.3S16.45 2 11.9 2zm-2.36 1.33a.77.77 0 110 1.54.77.77 0 010-1.54z"
          fill="#3776AB"
        />
        <path
          d="M12.1 22c4.5 0 4.2-1.95 4.2-1.95l-.01-2.02h-4.27v-.61h6.01S21 17.76 21 13.26c0-4.5-2.5-4.34-2.5-4.34h-1.49v2.09s.08 2.5-2.46 2.5h-4.24s-2.38-.04-2.38 2.3v3.89S7.55 22 12.1 22zm2.36-1.33a.77.77 0 110-1.54.77.77 0 010 1.54z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    name: "GitHub",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-14 sm:w-14" fill="#181717" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
  {
    name: "Vercel",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-14 sm:w-14" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" fill="#0F172A" />
        <path d="M12 6.2l6.2 10.6H5.8L12 6.2z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: "Render",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-14 sm:w-14" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5.5" fill="#0F172A" />
        <path
          d="M15.6 7.2a4.4 4.4 0 00-4.38 4.02c-.05.61-.55 1.08-1.16 1.08H7.2v4.5h4.5v-2.4c0-.66.54-1.2 1.2-1.2h2.7a4.4 4.4 0 000-8.8z"
          fill="#46E3B7"
        />
        <circle cx="15.2" cy="10.2" r="1.5" fill="#0F172A" />
      </svg>
    ),
  },
];

export function TechMarquee() {
  return (
    <section
      aria-label="Technologies We Build With"
      className="relative w-full py-6 sm:py-8 overflow-hidden select-none"
    >
      <style>{`
        @keyframes gd-tech-marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .gd-marquee-track {
          display: flex;
          width: max-content;
          animation: gd-tech-marquee 28s linear infinite;
          will-change: transform;
        }
        .gd-marquee-wrap:hover .gd-marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .gd-marquee-track {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className="gd-marquee-wrap relative overflow-hidden py-3"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-32 bg-gradient-to-r from-white via-white/85 to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-32 bg-gradient-to-l from-white via-white/85 to-transparent z-10"
          />

          <div className="gd-marquee-track items-center">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex items-center gap-14 sm:gap-20 pr-14 sm:pr-20">
                {TECH_ITEMS.map((item) => (
                  <div
                    key={`${dupIdx}-${item.name}`}
                    title={item.name}
                    aria-label={item.name}
                    className="flex items-center justify-center transition-transform duration-300 hover:scale-110 shrink-0"
                  >
                    {item.icon}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TechMarquee;
