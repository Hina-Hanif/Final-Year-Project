import Link from "next/link";

import { SectionCard } from "@/components/ui/SectionCard";
import { StatusBadge } from "@/components/ui/StatusBadge";

const PLANNED_SCREENS = [
  {
    title: "Student Profile",
    href: "/profile",
    summary:
      "Capture and maintain structured academic, personal, and preference information for ProfileAgent normalization.",
  },
  {
    title: "Scholarship Dashboard",
    href: "/scholarships",
    summary:
      "Display source-grounded international scholarships with eligibility status and match summaries.",
  },
  {
    title: "Scholarship Details",
    href: "/scholarships/details",
    summary:
      "Inspect full scholarship descriptions, mandatory requirements, deadlines, and official source evidence.",
  },
  {
    title: "Application Case",
    href: "/cases",
    summary:
      "Track selected scholarship requirements, student documents, ordered tasks, readiness, and verification.",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <StatusBadge label="Frontend Foundation Ready" tone="info" />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          ScholarshipPilot
        </h1>
        <p className="mt-1 text-sm font-medium text-brand-700">
          AI-Powered International Scholarship Decision Support
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
          This application shell establishes the Phase 1 frontend structure for
          ScholarshipPilot AI. It separates layout, screens, reusable UI
          components, API service contracts, and TypeScript types so backend
          FastAPI services and AI agents can be integrated cleanly in upcoming
          phases.
        </p>
      </div>

      <SectionCard
        title="Planned Application Screens"
        subtitle="Placeholder routes reserved for the core student workflow."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {PLANNED_SCREENS.map((screen) => (
            <Link
              key={screen.href}
              href={screen.href}
              className="group rounded-lg border border-slate-200 bg-slate-50/60 p-4 transition-colors hover:border-brand-600 hover:bg-white"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900 group-hover:text-brand-700">
                  {screen.title}
                </h3>
                <span className="text-xs text-slate-400 group-hover:text-brand-600">
                  Open &rarr;
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {screen.summary}
              </p>
            </Link>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Frontend Architecture Layers"
        subtitle="Designed to keep presentation decoupled from backend APIs, AI agents, and database models."
      >
        <div className="grid gap-3 text-xs text-slate-700 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="font-semibold text-slate-900">1. Frontend UI</div>
            <div className="mt-1 text-slate-600">
              App Router screens, layout shell &amp; reusable components
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="font-semibold text-slate-900">
              2. API / Service Layer
            </div>
            <div className="mt-1 text-slate-600">
              Typed service contracts ready for FastAPI endpoints
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="font-semibold text-slate-900">
              3. Backend Services
            </div>
            <div className="mt-1 text-slate-600">
              FastAPI orchestration layer (to be connected later)
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="font-semibold text-slate-900">
              4. AI Agents &amp; DB
            </div>
            <div className="mt-1 text-slate-600">
              Six specialized agents &amp; PostgreSQL knowledge layer
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
