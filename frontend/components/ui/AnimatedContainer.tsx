"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface AnimatedContainerProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

export function AnimatedContainer({
  children,
  delayMs = 0,
  className = "",
}: AnimatedContainerProps) {
  return (
    <div
      className={`animate-fade-up ${className}`}
      style={delayMs > 0 ? { animationDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="animate-fade-up">
      {children}
    </div>
  );
}
