"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useInView, useReducedMotion } from "framer-motion";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeader } from "@/components/ui/SectionHeader";

import type { Stat } from "@/types";

const stats: Stat[] = [
  { value: "4+", label: "Years Exp" },
  { value: "2", label: "Companies Served" },
  { value: "8+", label: "Projects Delivered" },
  { value: "30+", label: "Google Badges" },
];

function AnimatedCounter({ value, label }: Stat) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  const numericValue = parseInt(value);
  const suffix = value.replace(/\d/g, "");

  useEffect(() => {
    if (!isInView || prefersReducedMotion) {
      if (isInView) setCount(numericValue);
      return;
    }

    let start = 0;
    const duration = 1500;
    const startTime = performance.now();

    function animate(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.floor(eased * numericValue);
      setCount(start);
      if (progress < 1) requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }, [isInView, numericValue, prefersReducedMotion]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-heading text-4xl font-bold text-brand-700 dark:text-white sm:text-5xl">
        {count}
        {suffix}
      </div>
      <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        {label}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader title="About Me" />
        </AnimatedSection>

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Left — avatar placeholder */}
          <AnimatedSection className="flex items-center justify-center lg:col-span-2">
            <div className="relative">
              <div className="h-64 w-64 overflow-hidden rounded-2xl shadow-xl sm:h-80 sm:w-80">
                <Image
                  src="/images/profile.jpeg"
                  alt="Usman Aslam — Agentic AI Engineer"
                  width={320}
                  height={320}
                  className="h-full w-full object-cover object-top"
                  priority
                />
              </div>
              {/* Decorative dot grid */}
              <div
                className="absolute -right-6 -bottom-6 -z-10 h-32 w-32 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #2E6DA4 1.5px, transparent 1.5px)",
                  backgroundSize: "12px 12px",
                }}
              />
            </div>
          </AnimatedSection>

          {/* Right — text */}
          <AnimatedSection className="lg:col-span-3" delay={0.2}>
            <div className="space-y-4 text-base leading-relaxed text-gray-700 dark:text-gray-300 sm:text-lg">
              <p>
                Precision-driven and impact-focused Lead Software Engineer and
                Agentic AI Engineer with 4+ years of hands-on experience
                designing and delivering scalable, enterprise-grade backend
                systems and intelligent AI solutions.
              </p>
              <p>
                I specialise in building production-grade multi-agent AI systems
                using Google&apos;s Agent Development Kit (ADK), Model Context
                Protocol (MCP), and Agent2Agent (A2A) protocols — the
                infrastructure layer powering the next generation of autonomous
                enterprise software.
              </p>
              <p>
                Deeply committed to safe, compliant, and responsible AI adoption
                — with hands-on implementation of HIPAA, SOC 2, and
                GDPR-aligned policy controls in live enterprise environments.
                Passionate about engineering cultures that prioritise quality at
                scale.
              </p>
            </div>
          </AnimatedSection>
        </div>

        {/* Stats */}
        <AnimatedSection delay={0.3}>
          <div className="mt-16 grid grid-cols-2 gap-8 rounded-2xl border border-border-default bg-surface-card p-8 shadow-sm sm:grid-cols-4">
            {stats.map((stat) => (
              <AnimatedCounter key={stat.label} {...stat} />
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
