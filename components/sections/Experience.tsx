"use client";

import { Briefcase } from "lucide-react";

import { experiences } from "@/data/experience";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            title="Work Experience"
            subtitle="My professional journey and growth"
          />
        </AnimatedSection>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 hidden h-full w-0.5 bg-gradient-to-b from-brand-700 via-brand-500 to-brand-200 sm:block md:left-8" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <AnimatedSection key={exp.title + exp.period} delay={i * 0.2}>
                <div className="relative flex gap-6 sm:gap-8 md:gap-12">
                  {/* Timeline dot */}
                  <div className="relative z-10 hidden sm:block">
                    <div
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-full border-4 md:h-16 md:w-16",
                        exp.tagColor === "green"
                          ? "border-success-400 bg-success-50 dark:border-success-500 dark:bg-success-900/30"
                          : "border-brand-400 bg-brand-50 dark:border-brand-400 dark:bg-brand-900/30"
                      )}
                    >
                      <Briefcase
                        size={20}
                        className="hidden text-brand-700 dark:text-white md:block"
                      />
                    </div>
                  </div>

                  {/* Content card */}
                  <div className="flex-1 rounded-2xl border border-border-default bg-surface-card p-6 shadow-sm transition-all hover:shadow-md sm:p-8">
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-heading text-xl font-bold text-brand-900 dark:text-white sm:text-2xl">
                          {exp.title}
                        </h3>
                        {exp.subtitle && (
                          <p className="text-sm font-medium text-brand-500 dark:text-brand-400">
                            {exp.subtitle}
                          </p>
                        )}
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                          {exp.company} · {exp.type}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span
                          className={cn(
                            "rounded-full px-3 py-1 text-xs font-semibold",
                            exp.tagColor === "green"
                              ? "bg-success-100 text-success-700 dark:bg-success-900/40 dark:text-success-400"
                              : "bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400"
                          )}
                        >
                          {exp.tag}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {exp.period}
                        </span>
                      </div>
                    </div>

                    {/* Summary */}
                    <p className="mt-4 text-gray-600 dark:text-gray-400">
                      {exp.summary}
                    </p>

                    {/* Bullets */}
                    <ul className="mt-4 space-y-3">
                      {exp.bullets.map((bullet, j) => (
                        <li
                          key={j}
                          className="flex gap-3 text-sm text-gray-700 dark:text-gray-300"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech stack */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.techStack.map((tech) => (
                        <Badge key={tech} label={tech} variant="outline" />
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
