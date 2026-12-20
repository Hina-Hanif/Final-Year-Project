import { StudentProfileForm } from "@/components/profile/StudentProfileForm";
import { AnimatedContainer } from "@/components/ui/AnimatedContainer";
import { Badge } from "@/components/ui/Badge";

export default function StudentProfilePage() {
  return (
    <div className="space-y-7">
      <AnimatedContainer>
        <header className="border-b border-ivory-200 pb-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge label="Student Onboarding" tone="jade" dot />
            <Badge label="Local Validation · No Backend Call" tone="neutral" />
          </div>
          <h1 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink-950 sm:text-[1.85rem]">
            Student Profile
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-500">
            Build your scholarship identity. ScholarshipPilot structures your
            academic background, eligibility details, and preferences into a
            verified{" "}
            <code className="rounded bg-ivory-100 px-1.5 py-0.5 font-mono text-xs text-ink-800">
              ProfileInput
            </code>{" "}
            payload for international scholarship matching.
          </p>
        </header>
      </AnimatedContainer>

      <StudentProfileForm />
    </div>
  );
}
