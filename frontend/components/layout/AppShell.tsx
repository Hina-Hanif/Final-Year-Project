"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

import { PageTransition } from "@/components/ui/AnimatedContainer";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import {
  ArrowRightIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/ui/Icons";

import {
  APP_NAVIGATION_ITEMS,
  isNavItemActive,
} from "./navigationConfig";
import { NavGlyph, SidebarNav } from "./SidebarNav";

function BrandMark() {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-jade-400/60 rounded-xl"
    >
      <span
        className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-champagne-300/30 bg-gradient-to-br from-jade-600 to-obsidian-800 text-xs font-semibold tracking-tight text-ivory-50 shadow-subtle transition-transform duration-200 ease-out-expo group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        SP
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border border-obsidian-950 bg-champagne-300" />
      </span>
      <div className="min-w-0">
        <div className="truncate font-display text-[15px] font-semibold tracking-[-0.02em] text-ivory-50">
          ScholarshipPilot
        </div>
        <div className="truncate text-[11px] tracking-wide text-ivory-200/55">
          AI Decision Support
        </div>
      </div>
    </Link>
  );
}

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentNav =
    APP_NAVIGATION_ITEMS.find((item) => isNavItemActive(item.href, pathname)) ??
    APP_NAVIGATION_ITEMS[0];

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  // Route "/" renders the full-bleed editorial landing experience without the app sidebar
  if (pathname === "/") {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-ivory-50 text-ink-950">
      {/* Desktop Obsidian Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-[272px] lg:flex-col lg:border-r lg:border-obsidian-800 lg:bg-obsidian-950 lg:text-ivory-50">
        <div className="flex h-full flex-col px-4 py-6">
          <div className="px-1.5 pb-6">
            <BrandMark />
          </div>

          <div className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory-200/40">
            Workspace
          </div>

          <div className="flex-1 overflow-y-auto pr-0.5">
            <SidebarNav items={APP_NAVIGATION_ITEMS} />
          </div>

          {/* Subtle Workspace Identity & Status Card */}
          <div className="mt-5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium text-ivory-100">
                Pilot Workspace
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-jade-400">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-jade-400 animate-pulse-soft"
                  aria-hidden="true"
                />
                Local Mode
              </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-ivory-200/50">
              Source-grounded scholarship matching and agent orchestration will
              connect in upcoming backend phases.
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Slide-Over Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          mobileMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-obsidian-950/60 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
        <div
          className={`relative flex h-full w-[280px] max-w-[85vw] flex-col border-r border-obsidian-800 bg-obsidian-950 px-4 py-5 text-ivory-50 shadow-obsidian transition-transform duration-300 ease-out-expo ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between gap-2 px-1 pb-5">
            <BrandMark />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-ivory-200 hover:bg-white/10"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">
            <SidebarNav
              items={APP_NAVIGATION_ITEMS}
              onNavigate={() => setMobileMenuOpen(false)}
            />
          </div>
          <div className="mt-4 border-t border-white/10 pt-3 text-[11px] text-ivory-200/50">
            ScholarshipPilot AI · International Scholarship Decision Support
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-[272px]">
        {/* Mobile Top Obsidian Header */}
        <header className="sticky top-0 z-30 border-b border-obsidian-800 bg-obsidian-950/95 text-ivory-50 backdrop-blur-md lg:hidden">
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <BrandMark />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-ivory-100 transition-colors hover:bg-white/10"
            >
              <MenuIcon className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Desktop Refined Top Utility Bar */}
        <header className="sticky top-0 z-20 hidden border-b border-ivory-200/80 bg-ivory-50/85 backdrop-blur-md lg:block">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-8 py-3.5">
            <div className="flex items-center gap-2.5 text-xs">
              <span className="font-medium text-ink-400">ScholarshipPilot</span>
              <span className="text-ivory-300" aria-hidden="true">
                /
              </span>
              <span className="font-medium text-ink-950">
                {currentNav.label}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Badge
                label="International Scholarship Intelligence"
                tone="champagne"
              />
              {pathname !== "/profile" ? (
                <ButtonLink href="/profile" variant="primary" size="sm">
                  <span>Student Profile</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </header>

        {/* Workspace Main Container */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-24 pt-6 sm:px-6 lg:px-8 lg:pb-14 lg:pt-8">
          <PageTransition>{children}</PageTransition>
        </main>

        {/* Subtle Desktop Footer */}
        <footer className="hidden border-t border-ivory-200/80 bg-ivory-50/70 lg:block">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-8 py-4 text-xs text-ink-400">
            <span>
              ScholarshipPilot — AI-Powered International Scholarship Decision
              Support
            </span>
            <span>Source-grounded guidance · Student-controlled workflow</span>
          </div>
        </footer>
      </div>

      {/* Dedicated Mobile Bottom Tab Navigation */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-ivory-200 bg-white/95 backdrop-blur-md lg:hidden"
      >
        <div className="grid grid-cols-5 px-1 py-1.5">
          {APP_NAVIGATION_ITEMS.map((item) => {
            const isActive = isNavItemActive(item.href, pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 rounded-lg py-1.5 text-[10px] font-medium transition-colors ${
                  isActive
                    ? "text-jade-700"
                    : "text-ink-400 hover:text-ink-800"
                }`}
              >
                {isActive ? (
                  <span
                    className="absolute top-0 h-0.5 w-6 rounded-full bg-jade-600"
                    aria-hidden="true"
                  />
                ) : null}
                <NavGlyph icon={item.icon} className="h-4 w-4" />
                <span className="truncate">{item.shortLabel}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
