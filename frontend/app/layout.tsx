import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";

import { RouteCurtainProvider } from "@/components/landing/RouteCurtain";
import { AppShell } from "@/components/layout/AppShell";

import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "ScholarshipPilot AI | Agentic Scholarship Application Management & Readiness",
  description:
    "Search is only the first step. ScholarshipPilot AI manages everything after — from source-grounded eligibility to document mapping, task planning, and final verification.",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable}`}
    >
      <body>
        <RouteCurtainProvider>
          <AppShell>{children}</AppShell>
        </RouteCurtainProvider>
      </body>
    </html>
  );
}
