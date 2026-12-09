"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Lanyard from "@/components/ui/Lanyard";

export function AboutLanyardIntro() {
  const [phase, setPhase] = useState<"visible" | "fading" | "gone">("visible");

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setPhase("fading"), 4200);
    const doneTimer = window.setTimeout(() => setPhase("gone"), 5000);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <AnimatePresence>
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: -16 }}
        animate={
          phase === "fading"
            ? { opacity: 0, y: -24, filter: "blur(8px)" }
            : { opacity: 1, y: 0, filter: "blur(0px)" }
        }
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-40 h-[520px] sm:h-[580px] pointer-events-none select-none"
      >
        <Lanyard
          frontImage="/logo.jpg"
          backImage="/logo.jpg"
          imageFit="contain"
          cardColor="#ffffff"
          orientation="portrait"
          finish="holographic"
          cornerRadius={0.35}
          size={0.56}
          anchor="right"
          strapLength={0.42}
          strapColor="#0f172a"
          metal="silver"
          gravity={1.15}
          damping={0.55}
          breeze={0.45}
          interactive={false}
          intro={true}
        />
      </motion.div>
    </AnimatePresence>
  );
}
