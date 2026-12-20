"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { MagneticButton } from "./MagneticButton";

const NAV_LINKS = [
  { label: "The Problem", href: "#problem" },
  { label: "Journey", href: "#journey" },
  { label: "Evidence", href: "#evidence" },
  { label: "Six Agents", href: "#agents" },
  { label: "Live Demo", href: "#live-demo" },
];

export function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-700"
      style={{
        paddingTop: scrolled ? "14px" : "24px",
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div
          className={`flex items-center justify-between transition-all duration-700 ${
            scrolled
              ? "rounded-full border border-[#C8A15A]/25 bg-[#0D1210]/[0.88] px-5 py-2.5 shadow-[0_24px_56px_-22px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:px-6"
              : "rounded-full border border-transparent bg-transparent px-1 py-1.5"
          }`}
          style={{
            transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {/* Wordmark + tiny gold compass glyph */}
          <Link
            href="/"
            data-cursor="Home"
            className="group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A15A] rounded-full"
          >
            <svg
              viewBox="0 0 28 28"
              className="h-5 w-5 shrink-0 transition-transform duration-700 group-hover:rotate-45"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="14"
                cy="14"
                r="11.5"
                stroke="#C8A15A"
                strokeWidth="1"
              />
              <path
                d="M14 5.5 L16.4 14 L14 22.5 L11.6 14 Z"
                stroke="#E3C98A"
                strokeWidth="1"
                strokeLinejoin="round"
              />
              <circle cx="14" cy="14" r="1.2" fill="#E3C98A" />
            </svg>
            <span className="lp-serif text-[21px] font-normal tracking-[0.01em] text-[#EFE9DB]">
              ScholarshipPilot{" "}
              <span className="italic text-[#E3C98A]">AI</span>
            </span>
          </Link>

          {/* Center navigation links with sliding gold underline */}
          <nav
            aria-label="Landing sections"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-cursor="View"
                className="group relative py-1 text-[13px] font-normal tracking-[0.02em] text-[#EFE9DB]/80 transition-colors duration-300 hover:text-[#EFE9DB] focus:outline-none focus-visible:text-[#E3C98A]"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#C8A15A] transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden items-center gap-5 md:flex">
            <Link
              href="/profile"
              data-cursor="View"
              className="group relative py-1 text-[13px] font-medium tracking-[0.02em] text-[#EFE9DB]/80 transition-colors duration-300 hover:text-[#EFE9DB]"
            >
              <span>Sign in</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#C8A15A] transition-transform duration-500 group-hover:scale-x-100"
              />
            </Link>
            <MagneticButton
              href="/profile"
              variant="gold-outline"
              cursorLabel="Explore"
              className="!px-5 !py-2.5 !text-[13px]"
            >
              <span>Launch Workspace</span>
            </MagneticButton>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EFE9DB]/15 text-[#EFE9DB] md:hidden"
          >
            <span className="flex flex-col gap-1.5">
              <span
                className={`block h-px w-4 bg-[#E3C98A] transition-transform duration-300 ${
                  mobileOpen ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-4 bg-[#E3C98A] transition-transform duration-300 ${
                  mobileOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        {/* Mobile dropdown */}
        <div
          className={`overflow-hidden transition-all duration-500 md:hidden ${
            mobileOpen ? "mt-3 max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
          style={{
            transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <div className="rounded-3xl border border-[#EFE9DB]/12 bg-[#0D1210]/95 p-6 backdrop-blur-xl">
            <nav aria-label="Mobile sections" className="flex flex-col gap-3.5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="lp-serif text-2xl font-light text-[#EFE9DB] transition-colors hover:text-[#E3C98A]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#24362F] pt-5">
              <Link
                href="/profile"
                onClick={() => setMobileOpen(false)}
                className="text-sm text-[#8FA096] hover:text-[#EFE9DB]"
              >
                Sign in
              </Link>
              <Link
                href="/profile"
                onClick={() => setMobileOpen(false)}
                className="rounded-full border border-[#C8A15A]/75 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#E3C98A]"
              >
                Launch Workspace
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
