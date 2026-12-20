import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "accent" | "secondary" | "ghost" | "light";
type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-obsidian-950 text-ivory-50 border border-obsidian-800 shadow-subtle hover:bg-obsidian-800 hover:-translate-y-px hover:shadow-card active:translate-y-0 active:scale-[0.99] focus-visible:ring-obsidian-950/30",
  accent:
    "bg-jade-600 text-white border border-jade-700/80 shadow-subtle hover:bg-jade-700 hover:-translate-y-px hover:shadow-card active:translate-y-0 active:scale-[0.99] focus-visible:ring-jade-500/35",
  secondary:
    "bg-white text-ink-950 border border-ivory-300 shadow-subtle hover:border-ink-400/60 hover:bg-ivory-50 hover:-translate-y-px active:translate-y-0 active:scale-[0.99] focus-visible:ring-jade-500/25",
  ghost:
    "bg-transparent text-ink-700 border border-transparent hover:bg-ivory-100 hover:text-ink-950 active:scale-[0.99] focus-visible:ring-jade-500/25",
  light:
    "bg-ivory-50 text-obsidian-950 border border-white/80 shadow-subtle hover:bg-white hover:-translate-y-px hover:shadow-card active:translate-y-0 active:scale-[0.99] focus-visible:ring-champagne-300/50",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs gap-1.5 rounded-lg",
  md: "px-4 py-2.5 text-sm gap-2 rounded-xl",
  lg: "px-5 py-3 text-sm gap-2 rounded-xl",
};

const BASE_CLASSES =
  "group inline-flex items-center justify-center font-medium transition-all duration-200 ease-out-expo focus:outline-none focus-visible:ring-4 disabled:pointer-events-none disabled:opacity-50";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
    >
      {children}
    </Link>
  );
}
