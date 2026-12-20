"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

import {
  MOTION_DURATION,
  MOTION_EASE,
  prefersReducedMotion,
} from "./motionTokens";

gsap.registerPlugin(ScrollTrigger);

const PRINCIPLES = [
  "Never auto-submits.",
  "Never fabricates.",
  "Never hides uncertainty.",
];

export function ControlSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll("[data-control-item]");
      if (!items) return;

      items.forEach((item, idx) => {
        const text = item.querySelector("[data-control-text]");
        const rule = item.querySelector("[data-control-rule]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 84%",
            once: true,
          },
        });

        tl.fromTo(
          text,
          { yPercent: 108, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: MOTION_DURATION.standard,
            delay: idx * 0.06,
            ease: MOTION_EASE.entranceGsap,
          }
        ).fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.0,
            ease: MOTION_EASE.entranceGsap,
          },
          "-=0.55"
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="lp-grain relative overflow-hidden bg-[#0D1210] py-40 text-center text-[#EFE9DB] sm:py-48 lg:py-56"
    >
      <div className="relative z-10 mx-auto max-w-[1100px] px-5 sm:px-8">
        <p className="lp-eyebrow mb-12 text-[#C8A15A]">
          The Student Stays in Control
        </p>

        <div className="space-y-8 sm:space-y-10">
          {PRINCIPLES.map((phrase, idx) => (
            <div
              key={phrase}
              data-control-item
              className="mx-auto flex max-w-4xl flex-col items-center"
            >
              <div className="overflow-hidden pb-2">
                <p
                  data-control-text
                  className={`lp-serif text-[clamp(2.5rem,6.5vw,5.8rem)] font-light leading-[1.02] tracking-[-0.01em] ${
                    idx === 2 ? "italic text-[#E3C98A]" : "text-[#EFE9DB]"
                  }`}
                >
                  {phrase}
                </p>
              </div>
              <div
                data-control-rule
                aria-hidden="true"
                className="mt-3 h-px w-48 origin-left bg-gradient-to-r from-transparent via-[#C8A15A]/75 to-transparent sm:w-72"
              />
            </div>
          ))}
        </div>

        <p className="mx-auto mt-14 max-w-xl text-[17px] leading-[1.65] text-[#8FA096]">
          Every consequential action needs your explicit confirmation.
        </p>
      </div>
    </section>
  );
}
