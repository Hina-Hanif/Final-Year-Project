"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { NavItem } from "@/types";

interface SidebarNavProps {
  items: NavItem[];
}

export function SidebarNav({ items }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation" className="space-y-1">
      {items.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : item.href === "/scholarships"
              ? pathname === "/scholarships"
              : item.href === "/scholarships/details"
                ? pathname.startsWith("/scholarships/")
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`block rounded-lg px-3 py-2.5 transition-colors ${
              isActive
                ? "bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100"
                : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <div className="text-sm font-medium">{item.label}</div>
            <div className="mt-0.5 text-xs text-slate-500">
              {item.description}
            </div>
          </Link>
        );
      })}
    </nav>
  );
}
