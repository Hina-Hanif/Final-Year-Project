import Link from "next/link";

import { SectionCard } from "./SectionCard";
import { StatusBadge } from "./StatusBadge";

interface PagePlaceholderProps {
  title: string;
  description: string;
  routePath: string;
  plannedCapabilities: string[];
  relatedLinks?: Array<{ label: string; href: string }>;
}

export function PagePlaceholder({
  title,
  description,
  routePath,
  plannedCapabilities,
  relatedLinks = [],
}: PagePlaceholderProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <StatusBadge label="Screen Placeholder" tone="info" />
            <code className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
              {routePath}
            </code>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">{description}</p>
        </div>
      </div>

      <SectionCard
        title="Planned Screen Scope"
        subtitle="This route is reserved in the Phase 1 frontend foundation. Full UI and backend integration will be added in later phases."
      >
        <ul className="space-y-2 text-sm text-slate-700">
          {plannedCapabilities.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {relatedLinks.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:border-brand-600 hover:text-brand-700"
              >
                {link.label}
              </Link>
            ))}
          </div>
        ) : null}
      </SectionCard>
    </div>
  );
}
