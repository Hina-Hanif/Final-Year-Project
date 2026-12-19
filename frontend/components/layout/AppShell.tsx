import Link from "next/link";
import type { ReactNode } from "react";

import { StatusBadge } from "@/components/ui/StatusBadge";
import type { NavItem } from "@/types";

import { SidebarNav } from "./SidebarNav";

const NAVIGATION_ITEMS: NavItem[] = [
  {
    label: "Overview",
    href: "/",
    description: "Application shell & roadmap",
  },
  {
    label: "Student Profile",
    href: "/profile",
    description: "Academic & personal profile",
  },
  {
    label: "Scholarship Dashboard",
    href: "/scholarships",
    description: "Recommendations & match levels",
  },
  {
    label: "Scholarship Details",
    href: "/scholarships/details",
    description: "Requirements & official sources",
  },
  {
    label: "Application Case",
    href: "/cases",
    description: "Documents, tasks & readiness",
  },
];

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-700 text-sm font-bold text-white"
              aria-hidden="true"
            >
              SP
            </span>
            <div>
              <div className="text-base font-semibold leading-tight text-slate-900">
                ScholarshipPilot
              </div>
              <div className="text-xs text-slate-500">
                AI-Powered International Scholarship Decision Support
              </div>
            </div>
          </Link>

          <StatusBadge label="Phase 1 Foundation" />
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:px-8">
        <aside className="w-full shrink-0 lg:w-64">
          <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
            <div className="px-3 pb-2 pt-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Navigation
            </div>
            <SidebarNav items={NAVIGATION_ITEMS} />
          </div>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs text-slate-500 sm:px-6 lg:px-8">
          <span>ScholarshipPilot AI — Final Year Project</span>
          <span>
            Frontend Shell · Backend API &amp; AI Agents Connected in Later
            Phases
          </span>
        </div>
      </footer>
    </div>
  );
}
