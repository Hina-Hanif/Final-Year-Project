"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import {
  BriefcaseCheckIcon,
  CompassIcon,
  DocumentDetailIcon,
  SparkleGridIcon,
  UserProfileIcon,
} from "@/components/ui/Icons";

import {
  isNavItemActive,
  type AppNavItem,
  type NavIconKey,
} from "./navigationConfig";

export function NavGlyph({
  icon,
  className = "h-4 w-4",
}: {
  icon: NavIconKey;
  className?: string;
}) {
  switch (icon) {
    case "overview":
      return <CompassIcon className={className} />;
    case "profile":
      return <UserProfileIcon className={className} />;
    case "scholarships":
      return <SparkleGridIcon className={className} />;
    case "details":
      return <DocumentDetailIcon className={className} />;
    case "cases":
      return <BriefcaseCheckIcon className={className} />;
  }
}

interface SidebarNavProps {
  items: AppNavItem[];
  onNavigate?: () => void;
}

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function SidebarNav({ items, onNavigate }: SidebarNavProps) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<{
    top: number;
    height: number;
    visible: boolean;
  }>({ top: 0, height: 0, visible: false });

  const activeHref =
    items.find((item) => isNavItemActive(item.href, pathname))?.href ?? null;

  useIsoLayoutEffect(() => {
    if (!activeHref || !containerRef.current) {
      setIndicator((prev) => ({ ...prev, visible: false }));
      return;
    }

    const activeEl = itemRefs.current[activeHref];
    if (!activeEl) {
      return;
    }

    setIndicator({
      top: activeEl.offsetTop,
      height: activeEl.offsetHeight,
      visible: true,
    });
  }, [activeHref]);

  return (
    <nav aria-label="Primary navigation" className="relative">
      <div ref={containerRef} className="relative space-y-1">
        {/* Smoothly gliding active indicator pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 rounded-xl border border-jade-500/35 bg-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-300 ease-out-expo"
          style={{
            transform: `translateY(${indicator.top}px)`,
            height: indicator.height,
            opacity: indicator.visible ? 1 : 0,
          }}
        >
          <span className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-r-full bg-jade-400" />
        </div>

        {items.map((item) => {
          const isActive = item.href === activeHref;

          return (
            <Link
              key={item.href}
              href={item.href}
              ref={(el) => {
                itemRefs.current[item.href] = el;
              }}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={`group relative z-10 flex items-start gap-3 rounded-xl px-3.5 py-2.5 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-jade-400/60 ${
                isActive
                  ? "text-ivory-50"
                  : "text-ivory-200/65 hover:bg-white/[0.035] hover:text-ivory-50"
              }`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ease-out-expo ${
                  isActive
                    ? "border-jade-400/35 bg-jade-500/15 text-jade-400"
                    : "border-white/[0.07] bg-white/[0.03] text-ivory-200/55 group-hover:translate-x-0.5 group-hover:border-white/15 group-hover:text-champagne-300"
                }`}
              >
                <NavGlyph icon={item.icon} className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[13px] font-medium">
                    {item.label}
                  </span>
                  {isActive ? (
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-champagne-300"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <div
                  className={`mt-0.5 truncate text-[11px] ${
                    isActive ? "text-ivory-200/70" : "text-ivory-200/40"
                  }`}
                >
                  {item.description}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
