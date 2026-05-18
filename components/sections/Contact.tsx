"use client";

import { Mail, Globe, Award, FileDown, MapPin } from "lucide-react";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeader } from "@/components/ui/SectionHeader";

import type { ContactLink } from "@/types";

const iconMap = {
  Mail: <Mail size={24} />,
  Linkedin: <Globe size={24} />,
  Award: <Award size={24} />,
  FileDown: <FileDown size={24} />,
};

const contactLinks: ContactLink[] = [
  {
    label: "Email",
    value: "usmanaslam1002@gmail.com",
    href: "mailto:usmanaslam1002@gmail.com",
    icon: "Mail",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/sardar-usman-aslam",
    href: "https://linkedin.com/in/sardar-usman-aslam",
    icon: "Linkedin",
  },
  {
    label: "Google Profile",
    value: "Diamond League · 39,260 pts",
    href: "https://partner.skills.google/public_profiles/4a128489-ec43-4c60-af5a-13ac83f6b549",
    icon: "Award",
  },
  {
    label: "Download CV",
    value: "Usman_Aslam_CV.pdf",
    href: "/cv/Usman_Aslam_CV.pdf",
    icon: "FileDown",
  },
];

export function Contact() {
  return (
    <section id="contact" className="bg-surface-secondary py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader title="Let's Connect" />
        </AnimatedSection>

        <AnimatedSection>
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="font-heading text-2xl font-bold text-brand-900 dark:text-white sm:text-3xl">
              Open to senior Agentic AI Engineering
              <br className="hidden sm:block" /> and Tech Lead roles — remote or
              global.
            </h3>
            <p className="mt-4 text-gray-500 dark:text-gray-400">
              Whether you&apos;re building autonomous AI systems, hiring for
              enterprise AI roles, or want to discuss Agentic AI architecture —
              I&apos;d love to hear from you.
            </p>
          </div>
        </AnimatedSection>

        {/* Contact cards */}
        <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
          {contactLinks.map((link, i) => (
            <AnimatedSection key={link.label} delay={i * 0.1}>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group flex items-center gap-4 rounded-2xl border border-border-default bg-surface-card p-5 transition-all hover:border-brand-200 hover:shadow-md dark:hover:border-brand-800"
                aria-label={`${link.label}: ${link.value}`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white dark:bg-brand-900/40 dark:text-brand-300 dark:group-hover:bg-brand-500 dark:group-hover:text-white">
                  {iconMap[link.icon]}
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {link.label}
                  </p>
                  <p className="truncate font-medium text-brand-900 dark:text-white">
                    {link.value}
                  </p>
                </div>
              </a>
            </AnimatedSection>
          ))}
        </div>

        {/* Location */}
        <AnimatedSection delay={0.4}>
          <div className="mt-10 flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <MapPin size={16} />
            <span>
              Based in Islamabad, Pakistan · Available for remote and
              international opportunities
            </span>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
