"use client";

import dynamic from "next/dynamic";
import { useRef, type MouseEvent as ReactMouseEvent } from "react";

import { MagneticButton } from "./MagneticButton";
import { prefersReducedMotion } from "./motionTokens";
import { ReadinessRing } from "./ReadinessRing";
import { ItalicGoldEmphasis, MaskedLines } from "./TextReveal";

const WebGLAurora = dynamic(
  () => import("./WebGLAurora").then((m) => m.WebGLAurora),
  { ssr: false }
);

const SUPPORTED_PROGRAMS = [
  "HEC",
  "Ehsaas",
  "PEEF",
  "Fulbright",
  "Chevening",
  "Commonwealth",
  "DAAD",
  "Stipendium Hungaricum",
];

const HERO_REQUIREMENTS = [
  {
    name: "Official Academic Transcript",
    meta: "Mapped · transcript_uaf.pdf",
    status: "Satisfied",
    color: "#6FAE8E",
    bg: "rgba(111, 174, 142, 0.12)",
    border: "rgba(111, 174, 142, 0.3)",
  },
  {
    name: "CNIC & Domicile Record",
    meta: "Verified against profile",
    status: "Satisfied",
    color: "#6FAE8E",
    bg: "rgba(111, 174, 142, 0.12)",
    border: "rgba(111, 174, 142, 0.3)",
  },
  {
    name: "Verified Income Certificate",
    meta: "Mandatory · Required for need review",
    status: "Blocker",
    color: "#C8553D",
    bg: "rgba(200, 85, 61, 0.14)",
    border: "rgba(200, 85, 61, 0.35)",
  },
  {
    name: "Faculty Reference Letter",
    meta: "Awaiting referee upload",
    status: "Pending",
    color: "#D9A441",
    bg: "rgba(217, 164, 65, 0.12)",
    border: "rgba(217, 164, 65, 0.32)",
  },
];

interface HeroSectionProps {
  introReady: boolean;
}

export function HeroSection({ introReady }: HeroSectionProps) {
  const tableauRef = useRef<HTMLDivElement | null>(null);

  function handleTableauMove(e: ReactMouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion() || !tableauRef.current) return;
    const rect = tableauRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    tableauRef.current.style.transform = `perspective(1200px) rotateY(${x * 7}deg) rotateX(${-y * 6}deg)`;
  }

  function handleTableauLeave() {
    if (!tableauRef.current) return;
    tableauRef.current.style.transform =
      "perspective(1200px) rotateY(0deg) rotateX(0deg)";
  }

  return (
    <section className="lp-grain relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#0D1210] pt-24 text-[#EFE9DB] sm:pt-24">
      <WebGLAurora />

      {/* Main editorial 12-column composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 items-center px-5 pb-10 pt-6 sm:px-8 lg:pb-8 lg:pt-4">
        <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 6 cols: Display typography + CTAs */}
          <div className="min-w-0 lg:col-span-6">
            <p
              className="lp-eyebrow mb-7 text-[#C8A15A] transition-all duration-1000"
              style={{
                opacity: introReady ? 1 : 0,
                transform: introReady ? "translateY(0)" : "translateY(14px)",
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              Agentic Scholarship Application Management
            </p>

            <MaskedLines
              as="h1"
              triggerOnScroll={false}
              ready={introReady}
              stagger={0.08}
              duration={1.4}
              className="lp-serif text-[clamp(3.3rem,7.2vw,6.8rem)] font-light leading-[0.96] tracking-[-0.01em] text-[#EFE9DB]"
              lines={[
                "Search is",
                <span key="l2">
                  only the{" "}
                  <ItalicGoldEmphasis active={introReady}>
                    first
                  </ItalicGoldEmphasis>
                </span>,
                "step.",
              ]}
            />

            <p
              className="mt-8 max-w-md text-[17px] leading-[1.65] text-[#8FA096] transition-all duration-1000 sm:text-[18px]"
              style={{
                opacity: introReady ? 1 : 0,
                transform: introReady ? "translateY(0)" : "translateY(20px)",
                transitionDelay: "360ms",
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              ScholarshipPilot AI manages everything after. From source-grounded
              eligibility to document mapping, task planning, and final
              pre-submission verification.
            </p>

            <div
              className="mt-10 flex flex-wrap items-center gap-6 transition-all duration-1000"
              style={{
                opacity: introReady ? 1 : 0,
                transform: introReady ? "translateY(0)" : "translateY(20px)",
                transitionDelay: "480ms",
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <MagneticButton
                href="#live-demo"
                variant="gold-outline"
                cursorLabel="Explore"
              >
                <span>Open interactive demo</span>
                <span aria-hidden="true" className="text-base leading-none">
                  &rarr;
                </span>
              </MagneticButton>

              <a
                href="#journey"
                data-cursor="View"
                className="group inline-flex items-center gap-2.5 py-2 text-[14px] font-medium tracking-[0.02em] text-[#EFE9DB]/85 transition-colors duration-300 hover:text-[#E3C98A]"
              >
                <span>See how it works</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-500 ease-out group-hover:translate-x-1.5"
                >
                  &rarr;
                </span>
              </a>
            </div>
          </div>

          {/* Right 6 cols: Composed floating 3D-tilting product tableau */}
          <div
            className="relative min-w-0 lg:col-span-6"
            onMouseMove={handleTableauMove}
            onMouseLeave={handleTableauLeave}
            data-cursor="Explore"
          >
            <div
              ref={tableauRef}
              className="relative transition-transform duration-700 ease-out will-change-transform"
              style={{
                opacity: introReady ? 1 : 0,
                transitionProperty: "transform, opacity",
                transitionDelay: introReady ? "240ms" : "0ms",
              }}
            >
              {/* Soft ambient champagne glow behind tableau */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-[40px] opacity-55 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle at 65% 35%, rgba(200, 161, 90, 0.16), transparent 60%)",
                }}
              />

              {/* Primary Application Case Card */}
              <div className="lp-float-slow lp-surface-dark relative rounded-[28px] p-5 backdrop-blur-md sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-5 border-b border-[#EFE9DB]/10 pb-5">
                  <div className="min-w-0 flex-1">
                    <div className="lp-eyebrow text-[10px] text-[#C8A15A]">
                      Active Application Case
                    </div>
                    <h2 className="lp-serif mt-1.5 text-[25px] font-normal leading-[1.12] text-[#EFE9DB] sm:text-[28px]">
                      HEC Need-Based
                      <br />
                      Scholarship Program
                    </h2>
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#8FA096]">
                      <span>Strong Match</span>
                      <span aria-hidden="true" className="text-[#24362F]">
                        &bull;
                      </span>
                      <span>Source-verified requirements</span>
                    </div>
                  </div>

                  <ReadinessRing value={72} size={100} strokeWidth={3.5} />
                </div>

                {/* Requirement rows with generous breathing room */}
                <div className="mt-5 space-y-2.5">
                  {HERO_REQUIREMENTS.map((req) => (
                    <div
                      key={req.name}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EFE9DB]/[0.07] bg-[#0D1210]/55 px-4 py-3"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-[13.5px] font-medium text-[#EFE9DB]">
                          {req.name}
                        </div>
                        <div className="mt-0.5 text-[12px] text-[#8FA096]">
                          {req.meta}
                        </div>
                      </div>
                      <span
                        className="shrink-0 rounded-full px-3 py-1 text-[11px] font-medium tracking-[0.04em]"
                        style={{
                          color: req.color,
                          backgroundColor: req.bg,
                          border: `1px solid ${req.border}`,
                        }}
                      >
                        {req.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Overlapping NextBestAction Card */}
              <div className="lp-float-delayed relative z-20 mt-4 rounded-[24px] border border-[#C8A15A]/30 bg-[#14201B]/95 p-5 shadow-[0_30px_70px_-24px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(227,201,138,0.16)] backdrop-blur-xl sm:ml-auto sm:-mt-8 sm:max-w-[390px] sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="lp-eyebrow text-[10px] text-[#E3C98A]">
                    Next Best Action
                  </span>
                  <span className="text-[11px] font-medium text-[#C8553D]">
                    5 days left
                  </span>
                </div>
                <p className="lp-serif mt-2 text-[22px] font-normal leading-snug text-[#EFE9DB]">
                  Upload Income Certificate
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#8FA096]">
                  Mandatory requirement currently blocking final readiness.
                  Resolves +18% readiness upon verification.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom: Animated scroll hairline + slow serif marquee */}
      <div className="relative z-10 border-t border-[#EFE9DB]/10">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-6 px-5 py-5 sm:px-8">
          {/* Scroll indicator */}
          <div className="hidden shrink-0 items-center gap-3.5 sm:flex">
            <div className="relative h-8 w-px overflow-hidden bg-[#24362F]">
              <div className="lp-scroll-line absolute inset-0 bg-[#C8A15A]" />
            </div>
            <span className="lp-eyebrow text-[10px] text-[#8FA096]">
              Scroll to explore
            </span>
          </div>

          {/* Slow editorial marquee of supported programs */}
          <div
            className="relative min-w-0 flex-1 overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            }}
          >
            <div className="lp-marquee-track items-center gap-10">
              {[...SUPPORTED_PROGRAMS, ...SUPPORTED_PROGRAMS].map(
                (program, idx) => (
                  <div
                    key={`${program}-${idx}`}
                    className="flex shrink-0 items-center gap-10"
                  >
                    <span className="lp-serif text-[14px] uppercase tracking-[0.22em] text-[#EFE9DB]/65">
                      {program}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-[#C8A15A]/60"
                    />
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
