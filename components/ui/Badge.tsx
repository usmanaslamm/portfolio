"use client";

import { cn } from "@/lib/utils";

interface BadgeProps {
  label: string;
  variant?: "brand" | "soft" | "outline";
  size?: "sm" | "md";
}

export function Badge({ label, variant = "soft", size = "sm" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-medium transition-transform hover:scale-105",
        size === "sm" && "px-3 py-1 text-xs",
        size === "md" && "px-4 py-1.5 text-sm",
        variant === "brand" &&
          "bg-brand-700 text-white",
        variant === "soft" &&
          "bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300",
        variant === "outline" &&
          "border border-border-default text-gray-600 dark:text-gray-400"
      )}
    >
      {label}
    </span>
  );
}
