"use client";

import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

import {
  JOURNEY_STAGES,
  JourneyStageVisual,
} from "./JourneyStageVisual";
import { MOTION_EASE, prefersReducedMotion } from "./motionTokens";
import { MaskedLines } from "./TextReveal";

gsap.registerPlugin(ScrollTrigger);

const FLIGHT_PATH_D =
  "M 36 118 C 165 24, 285 208, 430 112 C 565 22, 685 204, 835 110 C 950 38, 1055 154, 1164 88";

interface WaypointCoord {
  x: number;
  y: number;
}

export function SignatureJourneySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const markerRef = useRef<SVGGElement | null>(null);
  const bgWordRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [waypoints, setWaypoints] = useState<WaypointCoord[]>([]);
  const [pathLen, setPathLen] = useState(1400);
  const [drawProgress, setDrawProgress] = useState(0.02);

  // Measure exact 13 waypoint positions along the SVG curve
  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    setPathLen(total);

    const coords: WaypointCoord[] = JOURNEY_STAGES.map((_, i) => {
      const ratio = i / (JOURNEY_STAGES.length - 1);
      const pt = path.getPointAtLength(ratio * total);
      return { x: pt.x, y: pt.y };
    });
    setWaypoints(coords);

    const firstPt = coords[0];
    if (markerRef.current && firstPt) {
      markerRef.current.setAttribute(
        "transform",
        `translate(${firstPt.x}, ${firstPt.y})`
      );
    }
  }, []);

  // Pinned ScrollTrigger on desktop (>= 1024px) when motion is allowed
  useEffect(() => {
    if (!sectionRef.current || !pathRef.current) return;
    if (prefersReducedMotion()) {
      setDrawProgress(1);
      return;
    }

    const mm = gsap.matchMedia();
    const path = pathRef.current;

    mm.add("(min-width: 1024px)", () => {
      const total = path.getTotalLength();

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=340%",
        pin: true,
        scrub: 0.75,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          setDrawProgress(p);

          const pt = path.getPointAtLength(p * total);
          if (markerRef.current) {
            markerRef.current.setAttribute(
              "transform",
              `translate(${pt.x}, ${pt.y})`
            );
          }

          if (bgWordRef.current) {
            bgWordRef.current.style.transform = `translate3d(${-p * 140}px, 0, 0)`;
          }

          const nextIdx = Math.min(
            JOURNEY_STAGES.length - 1,
            Math.round(p * (JOURNEY_STAGES.length - 1))
          );
          setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
        },
      });

      return () => {
        st.kill();
      };
    });

    return () => mm.revert();
  }, []);

  // Sync marker position when clicking a stage manually (desktop or mobile)
  function selectStage(idx: number) {
    setActiveIndex(idx);
    const ratio = idx / (JOURNEY_STAGES.length - 1);
    setDrawProgress(ratio);
    const pt = waypoints[idx];
    if (markerRef.current && pt) {
      markerRef.current.setAttribute("transform", `translate(${pt.x}, ${pt.y})`);
    }
  }

  const currentStage = JOURNEY_STAGES[activeIndex];

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="lp-grain relative flex min-h-screen scroll-mt-16 flex-col justify-center overflow-hidden bg-[#0D1210] py-28 text-[#EFE9DB] lg:pb-16 lg:pt-24"
    >
      {/* Large background serif word drifting horizontally on scroll */}
      <div
        ref={bgWordRef}
        aria-hidden="true"
        className="lp-serif pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[24vw] font-light leading-none tracking-[-0.02em] text-[#EFE9DB]/[0.025] will-change-transform"
      >
        Pilot
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="lp-eyebrow text-[#C8A15A]">The Signature Journey</p>
            <MaskedLines
              as="h2"
              className="lp-serif mt-3 text-[clamp(2.4rem,4.6vw,4.3rem)] font-light leading-[1.02] tracking-[-0.01em] text-[#EFE9DB]"
              lines={[
                <span key="j1">
                  Thirteen waypoints to{" "}
                  <span className="italic text-[#E3C98A]">readiness.</span>
                </span>,
              ]}
            />
          </div>
          <div className="lp-numerals text-right text-[15px] text-[#8FA096]">
            <span className="text-3xl font-light text-[#E3C98A]">
              {currentStage.code}
            </span>
            <span className="mx-1.5 text-[#24362F]">/</span>
            <span>13</span>
          </div>
        </div>

        {/* Curved Gold SVG Flight Path */}
        <div className="relative mt-8 overflow-visible sm:mt-10">
          <svg
            viewBox="0 0 1200 220"
            className="h-32 w-full sm:h-40 lg:h-48"
            fill="none"
            role="img"
            aria-label="Flight path of the 13 scholarship application readiness waypoints"
          >
            <defs>
              <linearGradient id="lpFlightGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9C7A3C" />
                <stop offset="55%" stopColor="#C8A15A" />
                <stop offset="100%" stopColor="#E3C98A" />
              </linearGradient>
              <filter id="lpGoldGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Unlit flight path base */}
            <path
              d={FLIGHT_PATH_D}
              stroke="#24362F"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Self-drawing champagne gold path */}
            <path
              ref={pathRef}
              d={FLIGHT_PATH_D}
              stroke="url(#lpFlightGold)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray={pathLen}
              strokeDashoffset={pathLen * (1 - drawProgress)}
              style={{
                transition: "stroke-dashoffset 120ms linear",
              }}
            />

            {/* 13 Waypoint Nodes */}
            {waypoints.map((pt, idx) => {
              const isReached = idx <= activeIndex;
              const isCurrent = idx === activeIndex;
              return (
                <g
                  key={JOURNEY_STAGES[idx].code}
                  className="cursor-pointer"
                  onClick={() => selectStage(idx)}
                  data-cursor="View"
                >
                  {isCurrent ? (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="16"
                      fill="rgba(200, 161, 90, 0.14)"
                      stroke="rgba(227, 201, 138, 0.45)"
                      strokeWidth="1"
                    />
                  ) : null}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isCurrent ? 6 : 4}
                    fill={isReached ? "#E3C98A" : "#0D1210"}
                    stroke={isReached ? "#E3C98A" : "#24362F"}
                    strokeWidth="1.5"
                    filter={isCurrent ? "url(#lpGoldGlow)" : undefined}
                  />
                  <text
                    x={pt.x}
                    y={pt.y + (idx % 2 === 0 ? -16 : 22)}
                    textAnchor="middle"
                    fill={isCurrent ? "#E3C98A" : isReached ? "#EFE9DB" : "#5E6A63"}
                    fontSize="10"
                    style={{
                      fontFamily: "var(--font-manrope), sans-serif",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {JOURNEY_STAGES[idx].code}
                  </text>
                </g>
              );
            })}

            {/* Travelling Gold Marker */}
            <g ref={markerRef}>
              <circle
                cx="0"
                cy="0"
                r="10"
                fill="rgba(227, 201, 138, 0.22)"
              />
              <circle
                cx="0"
                cy="0"
                r="4.5"
                fill="#EFE9DB"
                stroke="#C8A15A"
                strokeWidth="1.8"
              />
            </g>
          </svg>
        </div>

        {/* Left: Stage Number & Title | Right: Live Mini UI Illustration */}
        <div className="mt-6 grid items-center gap-10 lg:mt-8 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.code}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{
                  duration: 0.48,
                  ease: MOTION_EASE.entranceBezier,
                }}
              >
                <div className="flex items-center gap-3">
                  <span className="lp-numerals text-6xl font-light leading-none text-[#C8A15A] sm:text-7xl">
                    {currentStage.code}
                  </span>
                  <div className="h-px w-10 bg-[#C8A15A]/45" aria-hidden="true" />
                  <span className="lp-eyebrow text-[11px] text-[#8FA096]">
                    {currentStage.agent}
                  </span>
                </div>

                <h3 className="lp-serif mt-4 text-[clamp(2.2rem,4vw,3.75rem)] font-light leading-[1.02] tracking-[-0.01em] text-[#EFE9DB]">
                  {currentStage.title}
                </h3>

                <p className="mt-4 max-w-lg text-[16px] leading-[1.68] text-[#8FA096] sm:text-[17px]">
                  {currentStage.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Waypoint Pills (also powers mobile navigation smoothly) */}
            <div className="mt-8 flex flex-wrap gap-1.5">
              {JOURNEY_STAGES.map((stage, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={stage.code}
                    type="button"
                    onClick={() => selectStage(idx)}
                    data-cursor="View"
                    className={`rounded-full px-3 py-1.5 text-[11px] transition-all duration-300 ${
                      active
                        ? "border border-[#C8A15A]/70 bg-[#C8A15A]/15 text-[#E3C98A]"
                        : "border border-[#24362F] text-[#8FA096] hover:border-[#C8A15A]/35 hover:text-[#EFE9DB]"
                    }`}
                  >
                    <span className="mr-1 opacity-60">{stage.code}</span>
                    <span>{stage.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live Mini UI Illustration */}
          <div className="min-w-0 lg:col-span-6">
            <div className="lp-surface-dark min-h-[296px] rounded-[28px] p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.code}
                  initial={{ opacity: 0, y: 14, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.985 }}
                  transition={{
                    duration: 0.45,
                    ease: MOTION_EASE.entranceBezier,
                  }}
                >
                  <JourneyStageVisual stageIndex={activeIndex} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
