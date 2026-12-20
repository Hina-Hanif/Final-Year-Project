import { AnimatedContainer } from "@/components/ui/AnimatedContainer";
import { Badge } from "@/components/ui/Badge";
import { EmptyWorkspaceState } from "@/components/ui/EmptyWorkspaceState";
import {
  CalendarClockIcon,
  ShieldVerifyIcon,
} from "@/components/ui/Icons";
import { SectionCard } from "@/components/ui/SectionCard";
import { Skeleton, SkeletonListRow } from "@/components/ui/Skeleton";

export default function ApplicationCasePage() {
  return (
    <div className="space-y-8">
      <AnimatedContainer>
        <header className="border-b border-ivory-200 pb-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge label="Application Readiness" tone="jade" dot />
            <Badge label="No Active Case Yet" tone="neutral" />
          </div>
          <h1 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink-950 sm:text-[1.85rem]">
            Scholarship Application Case
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-500">
            Central preparation workspace linking a selected scholarship&apos;s
            requirements, uploaded documents, ordered tasks, deadline tracking,
            and final pre-submission verification.
          </p>
        </header>
      </AnimatedContainer>

      <AnimatedContainer delayMs={80}>
        <EmptyWorkspaceState
          eyebrow="Readiness Workspace"
          title="No active application case has been started yet."
          description="After your Student Profile is matched against verified international scholarships, selecting a target programme creates a ScholarshipApplicationCase here to coordinate DocumentAgent mapping, ApplicationPlannerAgent tasks, and VerificationAgent checks."
          primaryCta={{ label: "Build Student Profile", href: "/profile" }}
          secondaryCta={{
            label: "Open Scholarship Dashboard",
            href: "/scholarships",
          }}
        />
      </AnimatedContainer>

      {/* Structural Application Case Blueprint */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <AnimatedContainer delayMs={140}>
            <SectionCard
              eyebrow="ApplicationPlannerAgent"
              title="Ordered Application Tasks"
              subtitle="Prioritized preparation steps with task dependencies and deadline-aware ordering."
              headerRight={<Badge label="Pending Backend" tone="neutral" />}
            >
              <div className="space-y-2.5">
                <SkeletonListRow />
                <SkeletonListRow />
                <SkeletonListRow />
              </div>
            </SectionCard>
          </AnimatedContainer>

          <AnimatedContainer delayMs={190}>
            <SectionCard
              eyebrow="DocumentAgent"
              title="Documents & Requirement Mapping"
              subtitle="Maps each StudentDocument to the ScholarshipRequirement it satisfies and flags missing mandatory documents as blockers."
            >
              <div className="space-y-2.5">
                <SkeletonListRow />
                <SkeletonListRow />
              </div>
            </SectionCard>
          </AnimatedContainer>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <AnimatedContainer delayMs={160}>
            <SectionCard
              eyebrow="Case Overview"
              title="Application Status & Readiness"
              subtitle="Readiness score will be calculated from real requirement, document, and verification state once active."
            >
              <div className="flex items-center gap-5 rounded-xl border border-ivory-200/80 bg-ivory-50/75 p-4">
                {/* Honest Empty Readiness Ring (No Fake Percentage) */}
                <div
                  className="relative flex h-20 w-20 shrink-0 items-center justify-center"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      fill="none"
                      stroke="#E6E0D4"
                      strokeWidth="6"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      fill="none"
                      stroke="#157455"
                      strokeOpacity="0.35"
                      strokeWidth="6"
                      strokeDasharray="16 185"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute font-mono text-sm font-semibold text-ink-400">
                    &mdash;
                  </span>
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <Badge label="Not Calculated" tone="champagne" />
                  <p className="text-xs leading-relaxed text-ink-500">
                    Status, readiness score, and next-best-action guidance
                    activate once an application case is created.
                  </p>
                </div>
              </div>
            </SectionCard>
          </AnimatedContainer>

          <AnimatedContainer delayMs={210}>
            <SectionCard
              eyebrow="Deadlines & Final Verification"
              title="Deadline & Pre-Submission Check"
              subtitle="Monitors official ScholarshipDeadline dates and surfaces VerificationAgent inconsistencies before submission."
            >
              <div className="space-y-3">
                <div className="rounded-xl border border-ivory-200/80 bg-ivory-50/70 p-3.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-ink-700">
                    <CalendarClockIcon className="h-4 w-4 text-champagne-700" />
                    <span>Deadline Tracker Slot</span>
                  </div>
                  <Skeleton className="mt-2.5 h-3 w-36" />
                </div>

                <div className="rounded-xl border border-ivory-200/80 bg-ivory-50/70 p-3.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-ink-700">
                    <ShieldVerifyIcon className="h-4 w-4 text-jade-700" />
                    <span>VerificationAgent Check Slot</span>
                  </div>
                  <Skeleton className="mt-2.5 h-3 w-44" />
                </div>
              </div>
            </SectionCard>
          </AnimatedContainer>
        </div>
      </div>
    </div>
  );
}
