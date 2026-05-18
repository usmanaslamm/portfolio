"use client";

import { Award, ExternalLink } from "lucide-react";

import { googleBadges, otherCertifications } from "@/data/certifications";
import { profile } from "@/data/profile";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

export function Certifications() {
  return (
    <section id="certifications" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            title="Certifications & Google Cloud Badges"
            subtitle="Continuous learning and verified expertise"
          />
        </AnimatedSection>

        {/* Google profile link */}
        <AnimatedSection>
          <a
            href={profile.googleBadge}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto mb-10 flex max-w-xl items-center justify-center gap-3 rounded-2xl border border-warning-100 bg-warning-50 p-4 text-center transition-all hover:shadow-md dark:border-warning-900/50 dark:bg-warning-900/20"
          >
            <Award className="text-warning-600 dark:text-warning-400" size={24} />
            <span className="font-medium text-warning-700 dark:text-warning-400">
              View full Google Developer Profile — Diamond League · 39,260 pts
            </span>
            <ExternalLink
              size={16}
              className="text-warning-600 dark:text-warning-400"
            />
          </a>
        </AnimatedSection>

        {/* Google badges grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {googleBadges.map((badge, i) => (
            <AnimatedSection key={badge.title} delay={i * 0.08}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-2xl border p-5 transition-all hover:shadow-md",
                  badge.highlight
                    ? "border-warning-400/50 bg-brand-900 text-white shadow-sm dark:border-warning-600/30 dark:bg-brand-950"
                    : "border-border-default bg-surface-card"
                )}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                      badge.highlight
                        ? "bg-warning-500/20 text-warning-400"
                        : "bg-brand-50 text-brand-500 dark:bg-brand-900/40 dark:text-brand-300"
                    )}
                  >
                    <Award size={16} />
                  </div>
                  <div className="flex-1">
                    <h3
                      className={cn(
                        "text-sm font-semibold leading-snug",
                        badge.highlight
                          ? "text-white"
                          : "text-brand-900 dark:text-white"
                      )}
                    >
                      {badge.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-1 text-xs",
                        badge.highlight
                          ? "text-gray-300"
                          : "text-gray-500 dark:text-gray-400"
                      )}
                    >
                      Google · {badge.date}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Other certifications */}
        <AnimatedSection delay={0.3}>
          <div className="mt-12">
            <h3 className="mb-4 font-heading text-lg font-semibold text-brand-900 dark:text-white">
              Other Certifications
            </h3>
            <div className="space-y-3">
              {otherCertifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-center justify-between rounded-xl border border-border-default bg-surface-card p-4"
                >
                  <div>
                    <p className="font-medium text-brand-900 dark:text-white">
                      {cert.title}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm text-gray-500 dark:text-gray-400">
                    {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
