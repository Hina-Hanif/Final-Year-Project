import { AnimatedContainer } from "@/components/ui/AnimatedContainer";
import { Badge } from "@/components/ui/Badge";
import { EmptyWorkspaceState } from "@/components/ui/EmptyWorkspaceState";
import { Skeleton, SkeletonCard } from "@/components/ui/Skeleton";

export default function ScholarshipDashboardPage() {
  return (
    <div className="space-y-8">
      <AnimatedContainer>
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-ivory-200 pb-6">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge label="Discovery & Eligibility" tone="champagne" dot />
              <Badge label="Awaiting Knowledge Layer" tone="neutral" />
            </div>
            <h1 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink-950 sm:text-[1.85rem]">
              Scholarship Dashboard
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-500">
              Source-grounded international scholarships evaluated against your
              normalized{" "}
              <code className="rounded bg-ivory-100 px-1.5 py-0.5 font-mono text-xs text-ink-800">
                StudentProfile
              </code>{" "}
              with transparent eligibility classifications.
            </p>
          </div>
        </header>
      </AnimatedContainer>

      {/* Product-Oriented Empty Workspace State */}
      <AnimatedContainer delayMs={80}>
        <EmptyWorkspaceState
          eyebrow="Scholarship Intelligence Workspace"
          title="Your personalized international scholarship matches will appear here."
          description="Once the backend Scholarship Knowledge Layer and EligibilityAgent are connected, your prepared Student Profile will be compared against verified scholarship requirements to produce Strong Match, Possible Match, and Not Eligible assessments backed by official SourceEvidence."
          primaryCta={{ label: "Complete Student Profile", href: "/profile" }}
          secondaryCta={{
            label: "Inspect Details Layout",
            href: "/scholarships/details",
          }}
        />
      </AnimatedContainer>

      {/* Structural Match Layout Blueprint (Zero Fake Scholarships) */}
      <AnimatedContainer delayMs={150}>
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-400">
                Future Interface Blueprint
              </p>
              <h2 className="mt-0.5 text-base font-semibold tracking-[-0.015em] text-ink-950">
                Match Card &amp; Filter Structure
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge label="Strong Match" tone="jade" />
              <Badge label="Possible Match" tone="champagne" />
              <Badge label="Not Eligible" tone="neutral" />
            </div>
          </div>

          {/* Filter Bar Skeleton */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ivory-200/80 bg-white/75 px-4 py-3"
            aria-hidden="true"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Skeleton className="h-8 w-44 rounded-lg" />
              <Skeleton className="h-8 w-28 rounded-lg" />
              <Skeleton className="h-8 w-32 rounded-lg" />
            </div>
            <Skeleton className="h-7 w-24 rounded-lg" />
          </div>

          {/* Match Card Skeleton Grid */}
          <div className="grid gap-4 md:grid-cols-2">
            <SkeletonCard label="Scholarship Match Slot · Source-Backed" />
            <SkeletonCard label="Scholarship Match Slot · Source-Backed" />
          </div>
        </section>
      </AnimatedContainer>
    </div>
  );
}
