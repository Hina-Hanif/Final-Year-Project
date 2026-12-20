"use client";

import { useRef, type MouseEvent as ReactMouseEvent } from "react";

import { MagneticButton } from "./MagneticButton";
import { prefersReducedMotion } from "./motionTokens";
import { BodyReveal, MaskedLines } from "./TextReveal";

export function ClosingCtaSection() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  function handleMouseMove(e: ReactMouseEvent<HTMLElement>) {
    if (prefersReducedMotion() || !glowRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.transform = `translate3d(${x - 260}px, ${y - 260}px, 0)`;
    glowRef.current.style.opacity = "1";
  }

  function handleMouseLeave() {
    if (!glowRef.current) return;
    glowRef.current.style.opacity = "0";
  }

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-[#F6F1E7] py-36 text-[#14201B] sm:py-44 lg:py-52"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Single large champagne-gold gradient band */}
        <div
          className="relative overflow-hidden rounded-[32px] border border-[#C8A15A]/45 px-7 py-20 text-center shadow-[0_36px_90px_-42px_rgba(13,18,16,0.22)] sm:px-14 sm:py-28 lg:py-32"
          style={{
            background:
              "linear-gradient(135deg, #FBF8F2 0%, #F1E4C8 52%, #E3C98A 100%)",
          }}
        >
          {/* Cursor-follow soft light */}
          <div
            ref={glowRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 h-[520px] w-[520px] rounded-full opacity-0 transition-opacity duration-700"
            style={{
              background:
                "radial-gradient(circle, rgba(255, 252, 244, 0.72) 0%, rgba(227, 201, 138, 0.2) 38%, transparent 70%)",
            }}
          />

          <div className="relative z-10 mx-auto max-w-4xl">
            <p className="lp-eyebrow text-[#9C7A3C]">Start With Your Profile</p>

            <MaskedLines
              as="h2"
              className="lp-serif mt-6 text-[clamp(2.8rem,6.5vw,6.2rem)] font-light leading-[0.98] tracking-[-0.01em] text-[#14201B]"
              lines={[
                "Begin your application",
                <span key="c2">
                  with <span className="italic text-[#9C7A3C]">clarity.</span>
                </span>,
              ]}
            />

            <BodyReveal className="mx-auto mt-7 max-w-xl text-[17px] leading-[1.65] text-[#14201B]/75">
              Build your structured StudentProfile in minutes — the foundation
              for source-grounded international scholarship decisions.
            </BodyReveal>

            <div className="mt-11">
              <MagneticButton
                href="/profile"
                variant="ink-outline"
                cursorLabel="Explore"
                className="!border-[#14201B]/45 !bg-[#14201B] !px-9 !py-4 !text-[15px] !text-[#F6F1E7]"
              >
                <span>Launch Workspace</span>
                <span aria-hidden="true">&rarr;</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
