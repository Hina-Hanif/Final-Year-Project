import { Badge } from "./Badge";
import { ButtonLink } from "./Button";
import { SectionCard } from "./SectionCard";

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
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ivory-200 pb-5">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Badge label="Screen Blueprint" tone="champagne" dot />
            <code className="rounded bg-ivory-100 px-2 py-0.5 font-mono text-xs text-ink-500">
              {routePath}
            </code>
          </div>
          <h1 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink-950">
            {title}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-ink-500">{description}</p>
        </div>
      </div>

      <SectionCard
        title="Planned Screen Scope"
        subtitle="Reserved workspace module ready for upcoming backend and agent integration."
      >
        <ul className="space-y-2.5 text-sm text-ink-700">
          {plannedCapabilities.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-jade-600"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {relatedLinks.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-3 border-t border-ivory-100 pt-4">
            {relatedLinks.map((link) => (
              <ButtonLink key={link.href} href={link.href} variant="secondary" size="sm">
                {link.label}
              </ButtonLink>
            ))}
          </div>
        ) : null}
      </SectionCard>
    </div>
  );
}
