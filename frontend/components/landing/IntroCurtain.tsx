"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

import { MOTION_EASE, prefersReducedMotion } from "./motionTokens";

interface IntroCurtainProps {
  onRevealStart: () => void;
}

export function IntroCurtain({ onRevealStart }: IntroCurtainProps) {
  const [done, setDone] = useState(false);
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const ringPathRef = useRef<SVGCircleElement | null>(null);
  const needlePathRef = useRef<SVGPathElement | null>(null);
  const calledRevealRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      if (!calledRevealRef.current) {
        calledRevealRef.current = true;
        onRevealStart();
      }
      setDone(true);
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });

      tl.fromTo(
        ringPathRef.current,
        { strokeDashoffset: 190 },
        {
          strokeDashoffset: 0,
          duration: 1.05,
          ease: MOTION_EASE.entranceGsap,
        },
        0.1
      )
        .fromTo(
          needlePathRef.current,
          { strokeDashoffset: 96 },
          {
            strokeDashoffset: 0,
            duration: 0.85,
            ease: MOTION_EASE.entranceGsap,
          },
          0.35
        )
        .fromTo(
          wordmarkRef.current,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: MOTION_EASE.entranceGsap,
          },
          0.5
        )
        .fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.25,
            ease: MOTION_EASE.transitionGsap,
          },
          0.15
        )
        .add(() => {
          if (!calledRevealRef.current) {
            calledRevealRef.current = true;
            onRevealStart();
          }
        }, 1.48)
        .to(
          curtainRef.current,
          {
            yPercent: -100,
            duration: 0.85,
            ease: MOTION_EASE.transitionGsap,
          },
          1.42
        );
    }, curtainRef);

    return () => ctx.revert();
  }, [onRevealStart]);

  if (done) return null;

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0D1210] px-6 text-[#EFE9DB]"
    >
      <div className="flex flex-col items-center gap-6">
        <svg viewBox="0 0 72 72" className="h-16 w-16" fill="none">
          <circle
            ref={ringPathRef}
            cx="36"
            cy="36"
            r="30"
            stroke="#C8A15A"
            strokeWidth="1.2"
            strokeDasharray="190"
            strokeDashoffset="190"
          />
          <path
            ref={needlePathRef}
            d="M36 14 L42 36 L36 58 L30 36 Z"
            stroke="#E3C98A"
            strokeWidth="1.15"
            strokeLinejoin="round"
            strokeDasharray="96"
            strokeDashoffset="96"
          />
          <circle cx="36" cy="36" r="2.2" fill="#C8A15A" />
        </svg>

        <div ref={wordmarkRef} className="text-center opacity-0">
          <div className="lp-serif text-2xl font-light tracking-[0.04em] text-[#EFE9DB]">
            ScholarshipPilot <span className="italic text-[#E3C98A]">AI</span>
          </div>
          <div className="lp-eyebrow mt-1.5 text-[10px] text-[#8FA096]">
            Application Management &amp; Readiness
          </div>
        </div>

        <div className="mt-2 h-px w-48 overflow-hidden bg-[#24362F]">
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-[#C8A15A]"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-[#C8A15A]/30" />
    </div>
  );
}
