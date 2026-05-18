"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";

import { profile } from "@/data/profile";

const floatingPills = [
  "Agentic AI",
  "MCP",
  "Google ADK",
  "GCP",
  "Python",
  "Java",
  "Vertex AI",
  "RAG",
  "A2A",
  "LangGraph",
];

function TypewriterText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayed(text);
      return;
    }
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, [text, prefersReducedMotion]);

  return (
    <span>
      {displayed}
      {displayed.length < text.length && (
        <span className="animate-pulse text-brand-500">|</span>
      )}
    </span>
  );
}

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-900/5 via-surface-primary to-brand-500/5 dark:from-brand-950/60 dark:via-[#0F172A] dark:to-brand-900/20" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        {/* Left content */}
        <div className="flex flex-col justify-center">
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-success-100 bg-success-50 px-4 py-1.5 text-sm text-success-700 dark:border-success-900 dark:bg-success-900/30 dark:text-success-400">
              <span className="h-2 w-2 rounded-full bg-success-500 animate-pulse" />
              Open to work
            </div>
          </motion.div>

          <h1 className="font-heading text-4xl font-bold leading-tight text-brand-900 dark:text-white sm:text-5xl lg:text-6xl">
            <TypewriterText text={profile.tagline} />
          </h1>

          <motion.p
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 text-lg leading-relaxed text-brand-500 dark:text-brand-400 sm:text-xl"
          >
            Agentic AI Engineer
            <br />
            <span className="text-gray-500 dark:text-gray-400">
              specialising in Google ADK · MCP · Multi-Agent Systems · GCP
            </span>
          </motion.p>

          <motion.p
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-4 max-w-lg text-base text-gray-600 dark:text-gray-400"
          >
            4+ years of building production-grade backend systems and intelligent
            AI solutions for enterprise clients in telehealth, supply chain, and
            AI governance domains.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-6 py-3 font-medium text-white shadow-lg shadow-brand-700/25 transition-all hover:bg-brand-800 hover:shadow-xl hover:shadow-brand-700/30"
            >
              View My Work
              <ArrowDown size={16} />
            </a>
            <a
              href={profile.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border-default px-6 py-3 font-medium text-brand-700 transition-all hover:border-brand-300 hover:bg-brand-50 dark:border-gray-600 dark:text-white dark:hover:border-brand-400 dark:hover:bg-brand-900/20"
            >
              <Download size={16} />
              Download CV
            </a>
          </motion.div>

          {/* Badge row */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500 dark:text-gray-400"
          >
            <span className="flex items-center gap-1.5">
              <span className="text-base">&#127941;</span> Google Cloud Certified
            </span>
            <span className="hidden sm:inline">·</span>
            <span className="flex items-center gap-1.5">
              <span className="text-base">&#128205;</span> Open to Remote
            </span>
          </motion.div>
        </div>

        {/* Right side — floating tech pills */}
        <div className="relative hidden lg:flex lg:items-center lg:justify-center">
          <div className="relative h-[500px] w-full">
            {/* Central glow */}
            <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-400/10 blur-3xl dark:bg-brand-500/5" />

            {floatingPills.map((pill, i) => {
              const angle = (i / floatingPills.length) * 2 * Math.PI;
              const radius = 160 + (i % 3) * 40;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <motion.div
                  key={pill}
                  className="absolute left-1/2 top-1/2"
                  initial={
                    prefersReducedMotion
                      ? { x, y, opacity: 1 }
                      : { x: 0, y: 0, opacity: 0 }
                  }
                  animate={{ x, y, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.3 + i * 0.1,
                    ease: "easeOut",
                  }}
                >
                  <motion.span
                    animate={
                      prefersReducedMotion
                        ? {}
                        : { y: [0, -8, 0] }
                    }
                    transition={{
                      duration: 3 + (i % 3),
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.2,
                    }}
                    className="inline-block whitespace-nowrap rounded-full border border-border-default bg-surface-card/90 px-4 py-2 text-sm font-medium text-brand-700 shadow-md backdrop-blur-sm dark:text-white"
                  >
                    {pill}
                  </motion.span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
