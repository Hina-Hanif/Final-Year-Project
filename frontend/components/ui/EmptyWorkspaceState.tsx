import type { ReactNode } from "react";

import { Badge } from "./Badge";
import { ButtonLink } from "./Button";
import { ArrowRightIcon } from "./Icons";

interface EmptyWorkspaceStateProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  visual?: ReactNode;
}

function DefaultIntelligenceOrb() {
  return (
    <div
      className="relative mx-auto flex h-24 w-24 items-center justify-center"
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="h-24 w-24">
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke="rgba(21, 116, 85, 0.16)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <g className="origin-center animate-orbit-slow">
          <circle
            cx="60"
            cy="60"
            r="36"
            fill="none"
            stroke="rgba(184, 146, 76, 0.35)"
            strokeWidth="1"
          />
          <circle cx="60" cy="24" r="3.5" fill="#157455" />
          <circle cx="96" cy="60" r="2.5" fill="#B8924C" />
        </g>
        <circle
          cx="60"
          cy="60"
          r="18"
          fill="#ECF7F1"
          stroke="rgba(21, 116, 85, 0.32)"
          strokeWidth="1.25"
        />
        <circle
          cx="60"
          cy="60"
          r="5.5"
          fill="#157455"
          className="animate-pulse-soft origin-center"
        />
      </svg>
    </div>
  );
}

export function EmptyWorkspaceState({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  visual,
}: EmptyWorkspaceStateProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-ivory-200/90 bg-white px-6 py-10 text-center shadow-card sm:px-10 sm:py-12">
      <div
        className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-55"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne-500/40 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-xl">
        <div className="mb-5">{visual ?? <DefaultIntelligenceOrb />}</div>

        <div className="mb-3 flex justify-center">
          <Badge label={eyebrow} tone="champagne" dot />
        </div>

        <h2 className="text-xl font-semibold tracking-[-0.02em] text-ink-950 sm:text-2xl">
          {title}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-500">
          {description}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href={primaryCta.href} variant="primary" size="md">
            <span>{primaryCta.label}</span>
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </ButtonLink>
          {secondaryCta ? (
            <ButtonLink href={secondaryCta.href} variant="secondary" size="md">
              {secondaryCta.label}
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </div>
  );
}
