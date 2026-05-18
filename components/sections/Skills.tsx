"use client";

import {
  Bot,
  Brain,
  Cloud,
  Code,
  Server,
  Shield,
  Wrench,
} from "lucide-react";

import { skillCategories } from "@/data/skills";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";

const iconMap: Record<string, React.ReactNode> = {
  Bot: <Bot size={20} />,
  Brain: <Brain size={20} />,
  Cloud: <Cloud size={20} />,
  Code: <Code size={20} />,
  Server: <Server size={20} />,
  Shield: <Shield size={20} />,
  Wrench: <Wrench size={20} />,
};

export function Skills() {
  return (
    <section id="skills" className="bg-surface-secondary py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            title="Skills & Technologies"
            subtitle="Technologies and tools I work with daily"
          />
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <AnimatedSection key={cat.category} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-border-default bg-surface-card p-6 transition-all hover:border-brand-200 hover:shadow-md dark:hover:border-brand-800">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                    {iconMap[cat.icon]}
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-brand-900 dark:text-white">
                    {cat.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <Badge
                      key={skill}
                      label={skill}
                      variant={
                        cat.category === "Agentic AI" ? "brand" : "soft"
                      }
                    />
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
