'use client';

import React from 'react';
import {
  Code2,
  Workflow,
  Sparkles,
  Layers,
  Gauge,
  ShieldCheck,
  Video,
  Glasses,
  SearchCheck,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { FeatureCard, type FeatureType } from '@/components/ui/grid-feature-cards';
import CloudAtlas from '@/components/ui/cloud-atlas';

const SKILLS_AND_WORKFLOWS: FeatureType[] = [
  {
    title: 'Full-Stack Architecture',
    icon: Code2,
    description: 'Modern Next.js 16, React 19, TypeScript, and edge APIs built for sub-second page performance.',
  },
  {
    title: 'Agile & Rapid Iteration',
    icon: Workflow,
    description: 'Sprint-based engineering cycles with continuous deployment, automated tests, and clear milestones.',
  },
  {
    title: 'AI & Smart Integrations',
    icon: Sparkles,
    description: 'Embedding automated workflows, intelligent chatbots, and AI assistance into existing business operations.',
  },
  {
    title: 'Scalable System Design',
    icon: Layers,
    description: 'Microservices, relational databases, and cloud infrastructure engineered to comfortably handle high spikes.',
  },
  {
    title: 'High-Converting Performance',
    icon: Gauge,
    description: 'Ultra-fast Core Web Vitals optimization and conversion-rate optimization (CRO) tailored for maximum sales.',
  },
  {
    title: 'Enterprise-Grade Security',
    icon: ShieldCheck,
    description: 'Role-based access control, OAuth 2.0 authentication, sanitized pipelines, and robust data protection.',
  },
];

type ViewAnimationProps = {
  delay?: number;
  className?: React.ComponentProps<typeof motion.div>['className'];
  children: React.ReactNode;
};

function AnimatedContainer({ className, delay = 0.1, children }: ViewAnimationProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ filter: 'blur(4px)', translateY: -8, opacity: 0 }}
      whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GridFeatureCardsSection() {
  return (
    <section id="skills" className="relative py-16 md:py-24 overflow-hidden">
      {/* Interactive Cloud Atlas Background behind feature cards */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-75">
        <CloudAtlas
          coverage={0.58}
          density={0.7}
          scale={0.9}
          opacity={0.5}
          wind={0.15}
          billow={1.2}
          speed={0.8}
          interactive={true}
          cloudColor={[0.82, 0.88, 0.98]}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-10 px-4 sm:px-6">
        <AnimatedContainer className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold tracking-wide text-indigo-700 ring-1 ring-indigo-700/10 mb-3">
            Our Core Competencies & Workflow
          </span>
          <h2 className="font-changa text-4xl font-normal tracking-wide text-slate-900 md:text-5xl lg:text-6xl drop-shadow-sm">
            Our Precision & Capabilities
          </h2>
          <p className="mt-3 text-sm tracking-wide text-slate-600 sm:text-base leading-relaxed">
            How Garry Digital 360 approaches every build — combining high-tier engineering standards with rapid business delivery.
          </p>
        </AnimatedContainer>

        <AnimatedContainer
          delay={0.2}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 p-1"
        >
          {SKILLS_AND_WORKFLOWS.map((feature, i) => (
            <FeatureCard key={i} feature={feature} />
          ))}
        </AnimatedContainer>
      </div>
    </section>
  );
}

export default GridFeatureCardsSection;

