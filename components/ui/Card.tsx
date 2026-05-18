import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border-default bg-surface-card p-6 shadow-sm",
        hover &&
          "transition-all duration-300 hover:shadow-lg hover:border-brand-200 dark:hover:border-brand-800 hover:-translate-y-1",
        className
      )}
    >
      {children}
    </div>
  );
}
