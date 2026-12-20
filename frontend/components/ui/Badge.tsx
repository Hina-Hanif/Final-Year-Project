import type { ReactNode } from "react";

export type BadgeTone =
  | "neutral"
  | "jade"
  | "champagne"
  | "obsidian"
  | "danger"
  | "info"
  | "success";

interface BadgeProps {
  label: string;
  tone?: BadgeTone;
  dot?: boolean;
  icon?: ReactNode;
  className?: string;
}

const TONE_STYLES: Record<BadgeTone, string> = {
  neutral: "border-ivory-200 bg-ivory-100/90 text-ink-700",
  jade: "border-jade-200 bg-jade-50 text-jade-700",
  success: "border-jade-200 bg-jade-50 text-jade-700",
  info: "border-jade-200 bg-jade-50 text-jade-700",
  champagne: "border-champagne-300/70 bg-champagne-50 text-champagne-700",
  obsidian: "border-white/15 bg-white/[0.06] text-ivory-100",
  danger: "border-red-200 bg-red-50 text-red-700",
};

const DOT_STYLES: Record<BadgeTone, string> = {
  neutral: "bg-ink-400",
  jade: "bg-jade-500",
  success: "bg-jade-500",
  info: "bg-jade-500",
  champagne: "bg-champagne-500",
  obsidian: "bg-jade-400",
  danger: "bg-red-500",
};

export function Badge({
  label,
  tone = "neutral",
  dot = false,
  icon,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium leading-snug tracking-wide transition-colors duration-200 ${TONE_STYLES[tone]} ${className}`}
    >
      {dot ? (
        <span
          className={`h-1.5 w-1.5 rounded-full ${DOT_STYLES[tone]}`}
          aria-hidden="true"
        />
      ) : null}
      {icon}
      <span>{label}</span>
    </span>
  );
}
