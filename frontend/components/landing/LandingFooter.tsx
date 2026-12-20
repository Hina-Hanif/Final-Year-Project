"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef } from "react";

import {
  MOTION_DURATION,
  MOTION_EASE,
  prefersReducedMotion,
} from "./motionTokens";

gsap.registerPlugin(ScrollTrigger);

export function LandingFooter() {
  const footerRef = useRef<HTMLElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!wordmarkRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        {
          clipPath: "inset(100% 0% 0% 0%)",
          scale: 1.08,
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          duration: MOTION_DURATION.hero,
          ease: MOTION_EASE.entranceGsap,
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="lp-grain relative overflow-hidden bg-[#0D1210] pb-14 pt-28 text-[#EFE9DB] sm:pt-36"
    >
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-10 border-b border-[#24362F] pb-14">
          <div className="max-w-md">
            <div className="lp-eyebrow text-[11px] text-[#C8A15A]">
              ScholarshipPilot AI
            </div>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#8FA096]">
              An agentic international scholarship application management and
              readiness platform engineered for source-grounded clarity.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-8 gap-y-3 text-[14px] text-[#EFE9DB]/80"
          >
            <Link
              href="/profile"
              data-cursor="View"
              className="transition-colors hover:text-[#E3C98A]"
            >
              Student Profile
            </Link>
            <Link
              href="/scholarships"
              data-cursor="View"
              className="transition-colors hover:text-[#E3C98A]"
            >
              Scholarships
            </Link>
            <Link
              href="/scholarships/details"
              data-cursor="View"
              className="transition-colors hover:text-[#E3C98A]"
            >
              Details Blueprint
            </Link>
            <Link
              href="/cases"
              data-cursor="View"
              className="transition-colors hover:text-[#E3C98A]"
            >
              Application Case
            </Link>
          </nav>
        </div>

        {/* Oversized clip-path revealed serif wordmark */}
        <div className="overflow-hidden py-10 sm:py-14">
          <div
            ref={wordmarkRef}
            className="lp-serif select-none text-center text-[clamp(2.9rem,11vw,9.2rem)] font-light leading-[0.94] tracking-[-0.01em] text-[#EFE9DB] will-change-transform"
          >
            ScholarshipPilot <span className="italic text-[#C8A15A]">AI</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#24362F] pt-7 text-[12.5px] text-[#8FA096]">
          <p>
            Final-Year Project. Demo data uses placeholder deadlines. Verify on
            official provider portals.
          </p>
          <p className="text-[#8FA096]/70">
            BS Software Engineering · University of Agriculture, Faisalabad
          </p>
        </div>
      </div>
    </footer>
  );
}
