import type { NavItem } from "@/types";

export type NavIconKey =
  | "overview"
  | "profile"
  | "scholarships"
  | "details"
  | "cases";

export interface AppNavItem extends NavItem {
  shortLabel: string;
  icon: NavIconKey;
}

export const APP_NAVIGATION_ITEMS: AppNavItem[] = [
  {
    label: "Overview",
    shortLabel: "Home",
    href: "/",
    description: "Platform intelligence & workflow",
    icon: "overview",
  },
  {
    label: "Student Profile",
    shortLabel: "Profile",
    href: "/profile",
    description: "Academic identity & criteria",
    icon: "profile",
  },
  {
    label: "Scholarship Dashboard",
    shortLabel: "Matches",
    href: "/scholarships",
    description: "Source-backed discovery",
    icon: "scholarships",
  },
  {
    label: "Scholarship Details",
    shortLabel: "Details",
    href: "/scholarships/details",
    description: "Requirements & citations",
    icon: "details",
  },
  {
    label: "Application Case",
    shortLabel: "Cases",
    href: "/cases",
    description: "Tasks, documents & readiness",
    icon: "cases",
  },
];

export function isNavItemActive(href: string, pathname: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  if (href === "/scholarships") {
    return pathname === "/scholarships";
  }
  if (href === "/scholarships/details") {
    return pathname.startsWith("/scholarships/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
