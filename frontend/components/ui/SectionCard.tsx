import type { ReactNode } from "react";

interface SectionCardProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  indexLabel?: string;
  headerRight?: ReactNode;
  children: ReactNode;
}

export function SectionCard({
  title,
  subtitle,
  eyebrow,
  indexLabel,
  headerRight,
  children,
}: SectionCardProps) {
  return (
    <section className="rounded-2xl border border-ivory-200/90 bg-white p-6 shadow-card transition-shadow duration-300 ease-out-expo sm:p-7">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-ivory-100 pb-4">
        <div className="flex items-start gap-3.5">
          {indexLabel ? (
            <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-ivory-200 bg-ivory-50 font-mono text-[11px] font-semibold text-jade-700">
              {indexLabel}
            </span>
          ) : null}
          <div>
            {eyebrow ? (
              <div className="mb-1 text-[11px] font-medium uppercase tracking-[0.14em] text-champagne-700">
                {eyebrow}
              </div>
            ) : null}
            <h2 className="text-base font-semibold tracking-[-0.015em] text-ink-950">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-1 text-[13px] leading-relaxed text-ink-500">
                {subtitle}
              </p>
            ) : null}
          </div>
        </div>
        {headerRight ? <div>{headerRight}</div> : null}
      </div>
      {children}
    </section>
  );
}
