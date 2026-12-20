import type { ReactNode } from "react";

type CardSurface = "default" | "muted" | "obsidian";

interface CardProps {
  surface?: CardSurface;
  interactive?: boolean;
  className?: string;
  children: ReactNode;
}

const SURFACE_CLASSES: Record<CardSurface, string> = {
  default: "border-ivory-200/90 bg-white shadow-card",
  muted: "border-ivory-200/80 bg-ivory-100/60 shadow-subtle",
  obsidian: "border-white/10 bg-obsidian-950 text-ivory-50 shadow-obsidian",
};

export function Card({
  surface = "default",
  interactive = false,
  className = "",
  children,
}: CardProps) {
  const interactiveClasses = interactive
    ? "transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-jade-500/35 hover:shadow-card-hover"
    : "transition-colors duration-200";

  return (
    <div
      className={`rounded-2xl border ${SURFACE_CLASSES[surface]} ${interactiveClasses} ${className}`}
    >
      {children}
    </div>
  );
}
