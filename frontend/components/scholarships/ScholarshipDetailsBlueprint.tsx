import { AnimatedContainer } from "@/components/ui/AnimatedContainer";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  ArrowRightIcon,
  CalendarClockIcon,
  ShieldVerifyIcon,
  SparkleGridIcon,
} from "@/components/ui/Icons";
import { SectionCard } from "@/components/ui/SectionCard";
import {
  Skeleton,
  SkeletonListRow,
  SkeletonText,
} from "@/components/ui/Skeleton";

interface ScholarshipDetailsBlueprintProps {
  scholarshipId?: string;
}

export function ScholarshipDetailsBlueprint({
  scholarshipId,
}: ScholarshipDetailsBlueprintProps) {
  const routeLabel = scholarshipId
    ? `/scholarships/${scholarshipId}`
    : "/scholarships/details";

  return (
    <div className="space-y-7">
      {/* Executive Scholarship Header Blueprint */}
      <AnimatedContainer>
        <Card surface="obsidian" className="relative overflow-hidden p-6 sm:p-8">
          <div
            className="pointer-events-none absolute inset-0 bg-obsidian-grid opacity-55"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne-300/35 to-transparent"
            aria-hidden="true"
          />

          <div className="relative space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge label="Scholarship Details Blueprint" tone="obsidian" dot />
                <code className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-champagne-300">
                  {routeLabel}
                </code>
              </div>
              <span className="text-xs text-ivory-200/50">
                No backend record loaded
              </span>
            </div>

            <div>
              <h1 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ivory-50 sm:text-3xl">
                {scholarshipId
                  ? `Scholarship Record: ${scholarshipId}`
                  : "Scholarship Details"}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ivory-200/70">
                This screen establishes the source-grounded detail view for a
                selected international scholarship — uniting identity, provider,
                official deadline, eligibility explanation, requirements, and
                SourceEvidence citations without fabricating scholarship facts.
              </p>
            </div>

            {/* Metadata Blueprint Slots */}
            <div className="grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                <div className="text-[11px] uppercase tracking-[0.12em] text-ivory-200/45">
                  Provider
                </div>
                <Skeleton dark className="mt-2 h-3.5 w-32" />
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-ivory-200/45">
                  <CalendarClockIcon className="h-3.5 w-3.5 text-champagne-300" />
                  <span>Official Deadline</span>
                </div>
                <Skeleton dark className="mt-2 h-3.5 w-28" />
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-ivory-200/45">
                  <ShieldVerifyIcon className="h-3.5 w-3.5 text-jade-400" />
                  <span>Official Source</span>
                </div>
                <Skeleton dark className="mt-2 h-3.5 w-36" />
              </div>
            </div>
          </div>
        </Card>
      </AnimatedContainer>

      {/* Two-Column Architectural Blueprint */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <AnimatedContainer delayMs={90}>
            <SectionCard
              eyebrow="EligibilityAgent Output"
              title="Eligibility Assessment & Match Explanation"
              subtitle="Displays Strong Match, Possible Match, or Not Eligible alongside clear reasons, matched conditions, failed criteria, and missing information."
              headerRight={<Badge label="Awaiting Evaluation" tone="neutral" />}
            >
              <div className="mb-4 flex flex-wrap gap-2">
                <Badge label="Strong Match" tone="jade" />
                <Badge label="Possible Match" tone="champagne" />
                <Badge label="Not Eligible" tone="neutral" />
              </div>
              <div className="rounded-xl border border-ivory-200/80 bg-ivory-50/70 p-4">
                <p className="mb-3 text-xs font-medium text-ink-500">
                  Match explanation &amp; uncertainty notes will populate here
                  once connected to the Eligibility API.
                </p>
                <SkeletonText lines={3} />
              </div>
            </SectionCard>
          </AnimatedContainer>

          <AnimatedContainer delayMs={140}>
            <SectionCard
              eyebrow="ScholarshipRequirement"
              title="Requirements & Mandatory Evidence"
              subtitle="Structured academic, language, nationality, financial, and document requirements sourced directly from the scholarship provider."
            >
              <div className="space-y-2.5">
                <SkeletonListRow />
                <SkeletonListRow />
                <SkeletonListRow />
              </div>
            </SectionCard>
          </AnimatedContainer>
        </div>

        <div className="space-y-6 lg:col-span-4">
          <AnimatedContainer delayMs={120}>
            <SectionCard
              eyebrow="SourceEvidence"
              title="Official Source Citations"
              subtitle="Every key requirement links to its official provider reference URL and supporting excerpt."
            >
              <div className="space-y-3">
                <div className="rounded-xl border border-ivory-200/80 bg-ivory-50/70 p-3.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-jade-700">
                    <ShieldVerifyIcon className="h-4 w-4" />
                    <span>Primary Official Source Slot</span>
                  </div>
                  <Skeleton className="mt-2.5 h-3 w-full" />
                  <Skeleton className="mt-2 h-3 w-3/4" />
                </div>
                <p className="text-xs leading-relaxed text-ink-400">
                  Unverified or missing facts are explicitly flagged rather than
                  treated as confirmed scholarship rules.
                </p>
              </div>
            </SectionCard>
          </AnimatedContainer>

          <AnimatedContainer delayMs={170}>
            <Card surface="muted" className="p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-jade-700">
                <SparkleGridIcon className="h-4 w-4" />
                <span>Next Workflow Step</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ink-500">
                Once a scholarship is evaluated against your Student Profile,
                you will be able to open a dedicated Application Case to track
                tasks, documents, and readiness.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <ButtonLink href="/profile" variant="primary" size="md">
                  <span>Complete Student Profile</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </ButtonLink>
                <ButtonLink href="/cases" variant="secondary" size="md">
                  <span>Preview Application Case</span>
                </ButtonLink>
              </div>
            </Card>
          </AnimatedContainer>
        </div>
      </div>
    </div>
  );
}
