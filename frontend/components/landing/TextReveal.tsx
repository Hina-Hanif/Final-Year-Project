"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

import {
  MOTION_DURATION,
  MOTION_EASE,
  prefersReducedMotion,
} from "./motionTokens";

gsap.registerPlugin(ScrollTrigger);

interface MaskedLinesProps {
  lines: ReactNode[];
  as?: "h1" | "h2" | "h3" | "div";
  className?: string;
  triggerOnScroll?: boolean;
  ready?: boolean;
  stagger?: number;
  duration?: number;
}

export function MaskedLines({
  lines,
  as: Tag = "h2",
  className = "",
  triggerOnScroll = true,
  ready = true,
  stagger = 0.08,
  duration = MOTION_DURATION.standard,
}: MaskedLinesProps) {
  const rootRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (!ready || !rootRef.current) return;
    const innerLines = rootRef.current.querySelectorAll("[data-line-inner]");
    if (prefersReducedMotion()) {
      gsap.set(innerLines, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      if (triggerOnScroll) {
        gsap.fromTo(
          innerLines,
          { yPercent: 110, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration,
            stagger,
            ease: MOTION_EASE.entranceGsap,
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      } else {
        gsap.fromTo(
          innerLines,
          { yPercent: 110, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration,
            stagger,
            ease: MOTION_EASE.entranceGsap,
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [ready, triggerOnScroll, stagger, duration]);

  return (
    <Tag ref={rootRef as never} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <span
            data-line-inner
            className="block will-change-transform"
            style={{
              transform: ready ? undefined : "translateY(110%)",
            }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

export function BodyReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    if (prefersReducedMotion()) {
      gsap.set(ref.current, { opacity: 1, y: 0, filter: "blur(0px)" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: 24, filter: "blur(5px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: MOTION_DURATION.standard,
          delay,
          ease: MOTION_EASE.entranceGsap,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 86%",
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function GoldDivider({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    if (prefersReducedMotion()) {
      gsap.set(ref.current, { scaleX: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: MOTION_EASE.entranceGsap,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <div
        ref={ref}
        className="h-px w-full origin-left bg-gradient-to-r from-[#C8A15A]/70 via-[#E3C98A]/45 to-transparent"
      />
    </div>
  );
}

export function ItalicGoldEmphasis({
  children,
  active = true,
}: {
  children: ReactNode;
  active?: boolean;
}) {
  const lineRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!active || !lineRef.current) return;
    if (prefersReducedMotion()) {
      gsap.set(lineRef.current, { scaleX: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.0,
          delay: 0.45,
          ease: MOTION_EASE.entranceGsap,
        }
      );
    }, lineRef);

    return () => ctx.revert();
  }, [active]);

  return (
    <span className="relative inline-block italic text-[#E3C98A]">
      {children}
      <span
        ref={lineRef}
        aria-hidden="true"
        className="absolute bottom-[0.06em] left-0 h-[1.5px] w-full origin-left bg-gradient-to-r from-[#C8A15A] to-[#E3C98A]"
        style={{ transform: active ? undefined : "scaleX(0)" }}
      />
    </span>
  );
}
