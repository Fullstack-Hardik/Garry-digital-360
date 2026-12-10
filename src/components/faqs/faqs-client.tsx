"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import FaqSection, { type FaqSectionData } from "@/components/ui/habit-faq-scroller";

interface FaqItem {
  question: string;
  answer: string;
  tag: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    tag: "Process & Demo",
    question: "How does Garry Digital 360 start a new website or software project?",
    answer:
      "We always understand your business, audience, and budget first. Before full production begins, we build and present a clear working demo so you can verify the design quality and direction with zero guesswork.",
  },
  {
    tag: "360° Virtual Tours",
    question: "How do 360° Virtual Tour camera shoots work for showrooms, hotels, or clinics?",
    answer:
      "Our team captures your physical space using high-resolution 8K HDR 360° cameras, edits every panorama cleanly, and publishes an interactive walkthrough directly to Google Street View, Google Maps, and your website.",
  },
  {
    tag: "Technology & Quality",
    question: "What technologies do you use, and how do you avoid shortcuts?",
    answer:
      "We build on modern Next.js, React, TypeScript, and Tailwind CSS with SEO-first semantic structure, fast Core Web Vitals, and clean backend APIs—zero jugaad, zero fake content, and zero bloated templates.",
  },
  {
    tag: "SEO & Growth",
    question: "How long does SEO take to show real ranking improvements?",
    answer:
      "Technical SEO fixes, Core Web Vitals optimization, and Google Business Profile 360° updates start showing improved indexing and local visibility within weeks, while competitive keyword rankings compound over 2 to 4 months.",
  },
  {
    tag: "Pricing & Support",
    question: "Are your plans budget-friendly, and do you provide ongoing maintenance?",
    answer:
      "Yes. We structure transparent, milestone-based pricing suited for growing startups and SMEs, backed by reliable post-launch service, security updates, and ongoing maintenance.",
  },
  {
    tag: "Marketing & Video",
    question: "Can you handle reels video editing and Meta/Google Ads alongside our website?",
    answer:
      "Yes—we offer complete 360° digital growth: cinematic short-form video ads, performance campaigns on Google and Meta, and conversion-focused landing pages engineered to maximize ROI.",
  },
];

const SCROLL_STATEMENT =
  "We understand your business first, show a working demo next, and build with zero shortcuts — clean Next.js code, SEO authority, and 8K 360° presence designed to earn lasting trust.";

const CLIENT_REVIEWS_DATA: FaqSectionData = {
  mainTitle: "Client Reviews & Feedback",
  mainSubtitle:
    "Real 5-star reviews from business owners, showrooms, clinics, and brands who partnered with Garry Digital 360 on Google Maps.",
  rows: [
    {
      id: "row1",
      speed: "65s",
      direction: "left",
      faqItems: [
        {
          id: "r1",
          question: "Hardik Yadav",
          meta: "3 reviews",
          href: "https://www.google.com/maps/contrib/103869763611583071318/reviews?hl=en-GB",
          answer:
            "The 360 virtual tours produced by Garry Digital 360 are truly immersive and beautifully capture the essence of our space. Garry's expertise in virtual tour photography is evident in the crisp detail and seamless navigation.",
        },
        {
          id: "r2",
          question: "Neeraj Kaushik",
          meta: "1 review · 1 photo",
          href: "https://www.google.com/maps/contrib/105174851939800883938/reviews?hl=en-GB",
          answer:
            "Agar aap apne business, showroom, school, hotel ya office ko online strong presence dena chahte hain to Garry Digital 360 Agency best choice hai. Highly recommended for 360° virtual tour and digital promotion services!",
        },
        {
          id: "r3",
          question: "Jahanvi Yadav",
          meta: "2 reviews",
          href: "https://www.google.com/maps/contrib/113065448861041526430/reviews?hl=en-GB",
          answer:
            "The Google Business Profile optimization Garry Digital 360 provided for my business was insightful. They really understood how to present our offerings effectively online. Seeing the improved visibility was a positive outcome.",
        },
        {
          id: "r4",
          question: "Lavish x Thakur",
          meta: "2 reviews",
          href: "https://www.google.com/maps/contrib/106610436965278634920/reviews?hl=en-GB",
          answer:
            "The 360 virtual tours from Garry Digital 360 are incredibly immersive! They truly showcase our business space with stunning clarity, making it easy for customers to explore before visiting.",
        },
        {
          id: "r5",
          question: "Kumar Aggarwal",
          meta: "2 reviews · 1 photo",
          href: "https://www.google.com/maps/contrib/115214324596132350551/reviews?hl=en-GB",
          answer:
            "The website Garry Digital 360 built for us is fantastic! It's visually appealing, easy to navigate, and has significantly boosted our online presence. The virtual tour photography is also a wonderful addition.",
        },
        {
          id: "r6",
          question: "Mayank Thakral",
          meta: "Local Guide · 67 reviews",
          href: "https://www.google.com/maps/contrib/100603914731290195868/reviews?hl=en-GB",
          answer:
            "Great price. The 360 virtual tours created by Garry Digital 360 are incredibly immersive. My property looks fantastic, offering potential clients a truly realistic preview. Smooth and professional process.",
        },
        {
          id: "r7",
          question: "Sakshi Thakur",
          meta: "2 reviews",
          href: "https://www.google.com/maps/contrib/101114880124388404538/reviews?hl=en-GB",
          answer:
            "The AI video ads Garry Digital 360 created were surprisingly effective! Our engagement jumped significantly. The process was smooth and the final product was visually striking.",
        },
      ],
    },
    {
      id: "row2",
      speed: "55s",
      direction: "right",
      faqItems: [
        {
          id: "r8",
          question: "Dhruv Rastogi",
          meta: "1 review",
          href: "https://www.google.com/maps/contrib/112194140381084286609/reviews?hl=en-GB",
          answer:
            "The Google Virtual Tour Garry Digital 360 created for our business is incredibly immersive. Potential customers can now explore our premises from anywhere. The photography and stitching quality is superb.",
        },
        {
          id: "r9",
          question: "Vedansh Saini",
          meta: "1 review",
          href: "https://www.google.com/maps/contrib/115749583986870252532/reviews?hl=en-GB",
          answer:
            "The video ads Garry Digital 360 created were surprisingly engaging. The visuals and pacing really captured attention for our product launch. A solid option for unique marketing content.",
        },
        {
          id: "r10",
          question: "Sunny Vihan",
          meta: "3 reviews",
          href: "https://www.google.com/maps/contrib/106602159039872531597/reviews?hl=en-GB",
          answer:
            "The AI Review Standee from Garry Digital 360 is a game-changer for customer feedback. It's incredibly intuitive to use, and the insights it provides are genuinely helpful.",
        },
        {
          id: "r11",
          question: "Jaivir Yadav",
          meta: "1 review",
          href: "https://www.google.com/maps/contrib/101331585996572149318/reviews?hl=en-GB",
          answer:
            "The AI Review Standee from Garry Digital 360 is a real game-changer for gathering feedback. It's incredibly user-friendly for customers and provides clear, actionable insights.",
        },
        {
          id: "r12",
          question: "Anjali",
          meta: "2 reviews",
          href: "https://www.google.com/maps/contrib/109108506183474044938/reviews?hl=en-IN",
          answer:
            "I made website for my solar energy shop they did very good job fully satisfied with Gaurav Sir.",
        },
        {
          id: "r13",
          question: "Sukh Singh",
          meta: "10 reviews",
          href: "https://www.google.com/maps/contrib/112825818498231088690/reviews?hl=en-IN",
          answer:
            "Very Good work done. I appreciate Garry Digital 360 for providing fantastic services.",
        },
        {
          id: "r14",
          question: "Anshul Yadav",
          meta: "1 review",
          href: "https://www.google.com/maps/contrib/115725083980464534600/reviews?hl=en-IN",
          answer:
            "Excellent photography. Highly recommended! Amazing work and great quality! Beautifully captured every moment.",
        },
      ],
    },
    {
      id: "row3",
      speed: "70s",
      direction: "left",
      faqItems: [
        {
          id: "r15",
          question: "Er Saleem Malik",
          meta: "6 reviews",
          href: "https://www.google.com/maps/contrib/106585827182545473971/reviews?hl=en-IN",
          answer:
            "You have set up an excellent profile for Delta Traders; the way you have structured it is fantastic, making it easy for every customer to understand everything clearly. Thank you so much.",
        },
        {
          id: "r16",
          question: "MD Jabir",
          meta: "3 reviews · 1 photo",
          href: "https://www.google.com/maps/contrib/104611738473007619436/reviews?hl=en-IN",
          answer:
            "Go with this man for make a real virtual tour. He makes you surprise with his own work so gave him an opportunity to serve you.",
        },
        {
          id: "r17",
          question: "Parul Yadav",
          meta: "3 reviews",
          href: "https://www.google.com/maps/contrib/102545769754110314312/reviews?hl=en-IN",
          answer:
            "I would like to thank Garry Digital Team for the best Virtual Tour 360 for my Aunt's Parlour in Roorkee. New Client List has increased after 360 on gmaps.",
        },
        {
          id: "r18",
          question: "Sagar Kamble",
          meta: "Local Guide · 8 reviews",
          href: "https://www.google.com/maps/contrib/106430856808885367291/reviews?hl=en-IN",
          answer:
            "Best 360 Photography Service Provider in all over India, best knowledgeable team and digital marketing service provider.",
        },
        {
          id: "r19",
          question: "Mohd. Taiyyab",
          meta: "Local Guide · 19 reviews",
          href: "https://www.google.com/maps/contrib/101480601393515343801/reviews?hl=en-IN",
          answer:
            "Garry digital 360° integration transformed our Google Business presence. Their Delhi team provided a truly smooth, effective service. Visibility significantly improved!",
        },
        {
          id: "r20",
          question: "Rakhee Yadav",
          meta: "4 reviews",
          href: "https://www.google.com/maps/contrib/117618404344809011198/reviews?hl=en-IN",
          answer:
            "360 Virtual Tour for Gym was really good in New Salempur Delhi. Garry Digital team was very professional and delivered project on Time. Thanks to Gaurav!",
        },
        {
          id: "r21",
          question: "Lavish Yadav",
          meta: "1 review",
          href: "https://www.google.com/maps/contrib/107188386849406494274/reviews?hl=en-IN",
          answer: "Best Virtual Tour for my Google Business on gmaps.",
        },
        {
          id: "r22",
          question: "Abhinav Kaushik",
          meta: "1 review",
          href: "https://www.google.com/maps/contrib/109891681260281000875/reviews?hl=en-IN",
          answer: "Great work on 360 virtual tour.",
        },
      ],
    },
  ],
};

function ScrollWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0, 1]);

  return (
    <span className="relative inline-block mr-[0.25em]">
      {/* Invisible semi-bold spacer keeps line wrapping completely stable */}
      <span className="font-semibold invisible select-none" aria-hidden="true">
        {word}
      </span>
      {/* Thin, delicate muted editorial base */}
      <span
        className="absolute inset-0 font-light text-slate-400/55 transition-colors"
        aria-hidden="true"
      >
        {word}
      </span>
      {/* Smoothly inked bold layer revealed on scroll */}
      <motion.span
        style={{ opacity }}
        className="absolute inset-0 font-semibold text-slate-900 will-change-[opacity]"
      >
        {word}
      </motion.span>
    </span>
  );
}

function ScrollWordHighlight() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.35"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 24,
    mass: 0.45,
  });

  const activeProgress = reduced ? scrollYProgress : smoothProgress;
  const words = SCROLL_STATEMENT.split(" ");

  return (
    <section
      ref={containerRef}
      aria-label="Our Philosophy"
      className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20"
    >
      <div className="rounded-[2rem] bg-white/40 backdrop-blur-2xl border border-white/80 px-7 py-10 sm:px-14 sm:py-16 shadow-[0_20px_60px_-18px_rgba(15,23,42,0.07),inset_0_1px_0_0_rgba(255,255,255,0.95)]">
        <p className="text-[10.5px] font-mono uppercase tracking-[0.24em] text-slate-500 mb-6">
          Scroll to Read — Our Promise
        </p>
        <p className="font-editorial text-[1.85rem] sm:text-[2.65rem] md:text-[3.05rem] leading-[1.24] tracking-[-0.015em] font-light">
          {words.map((word, i) => {
            const start = (i / words.length) * 0.82;
            const end = Math.min(1, start + 0.18);
            return (
              <ScrollWord
                key={`${word}-${i}`}
                word={word}
                progress={activeProgress}
                range={[start, end]}
              />
            );
          })}
        </p>
      </div>
    </section>
  );
}

export function FaqsClient() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <div className="pt-6 pb-20">
      {/* HERO HEADER */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center pt-6 pb-2">
        <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-slate-500 mb-3">
          Clear Answers &amp; Process
        </p>
        <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.028em] leading-[1.08] text-slate-900">
          Frequently Asked Questions
        </h1>
        <p className="mt-4 font-editorial text-xl sm:text-2xl font-light text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Everything you need to know about our working process, live demos, 360° virtual tours, SEO timelines, and ongoing care.
        </p>
      </section>

      {/* ELEGANT THIN EDITORIAL SCROLL-TO-BOLD SECTION */}
      <ScrollWordHighlight />

      {/* SCROLL-REVEALED FAQ CARDS */}
      <section aria-label="FAQ List" className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pb-12">
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={item.question}
                initial={
                  reduced
                    ? { opacity: 1 }
                    : { opacity: 0, y: 26, scale: 0.985, filter: "blur(5px)" }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{
                  duration: 0.65,
                  delay: Math.min(idx * 0.06, 0.28),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`rounded-2xl backdrop-blur-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-white/75 border-white shadow-[0_16px_44px_-14px_rgba(15,23,42,0.1),inset_0_1px_0_0_rgba(255,255,255,0.95)]"
                    : "bg-white/48 hover:bg-white/68 border-white/80 shadow-[0_8px_28px_-10px_rgba(15,23,42,0.06),inset_0_1px_0_0_rgba(255,255,255,0.9)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                >
                  <div>
                    <span className="inline-block text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500 mb-1.5">
                      {item.tag}
                    </span>
                    <h2 className="text-[15.5px] sm:text-[17px] font-medium tracking-[-0.01em] text-slate-900 leading-snug">
                      {item.question}
                    </h2>
                  </div>
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "border-slate-900/15 bg-slate-900 text-white rotate-180"
                        : "border-slate-900/10 bg-white/60 text-slate-500"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-0 text-sm sm:text-[15px] text-slate-600 leading-relaxed border-t border-slate-900/[0.05]">
                        <p className="pt-4">{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CLIENT REVIEWS HORIZONTAL SCROLLER */}
      <section aria-label="Client Reviews" className="pt-8 pb-4">
        <FaqSection data={CLIENT_REVIEWS_DATA} />
      </section>
    </div>
  );
}
