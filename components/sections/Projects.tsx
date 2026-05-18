"use client";

import { projects } from "@/data/projects";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const domainColorMap: Record<string, string> = {
  teal: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400",
  navy: "bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300",
  accent: "bg-brand-100 text-brand-600 dark:bg-brand-800/30 dark:text-brand-400",
  purple: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  slate: "bg-slate-100 text-slate-700 dark:bg-slate-800/30 dark:text-slate-300",
};

const statusColorMap: Record<string, string> = {
  Production: "text-success-600 dark:text-success-400",
  "Final Year Project": "text-purple-600 dark:text-purple-400",
};

const cardGradients: Record<string, string> = {
  teal: "from-teal-500/10 to-teal-600/5 dark:from-teal-500/5 dark:to-teal-600/5",
  navy: "from-brand-700/10 to-brand-500/5 dark:from-brand-700/10 dark:to-brand-500/5",
  accent: "from-brand-500/10 to-brand-400/5 dark:from-brand-500/10 dark:to-brand-400/5",
  purple: "from-purple-500/10 to-purple-600/5 dark:from-purple-500/5 dark:to-purple-600/5",
  slate: "from-slate-500/10 to-slate-600/5 dark:from-slate-500/5 dark:to-slate-600/5",
};

export function Projects() {
  return (
    <section id="projects" className="bg-surface-secondary py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            title="Featured Projects"
            subtitle="Real-world systems built for enterprise scale"
          />
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <AnimatedSection key={project.title} delay={i * 0.1}>
              <div className="group h-full overflow-hidden rounded-2xl border border-border-default bg-surface-card shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
                {/* Card header gradient */}
                <div
                  className={cn(
                    "h-2 bg-gradient-to-r",
                    cardGradients[project.domainColor]
                  )}
                />

                <div className="p-6">
                  {/* Domain + status */}
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 text-xs font-semibold",
                        domainColorMap[project.domainColor]
                      )}
                    >
                      {project.domain}
                    </span>
                    <span
                      className={cn(
                        "flex items-center gap-1.5 text-xs font-medium",
                        statusColorMap[project.status] || "text-gray-500"
                      )}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {project.status}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-4 font-heading text-xl font-bold text-brand-900 dark:text-white">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} label={tech} variant="outline" />
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
