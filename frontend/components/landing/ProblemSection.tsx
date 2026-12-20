"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

import { prefersReducedMotion } from "./motionTokens";
import { GoldDivider } from "./TextReveal";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS =
  "Most portals hand you a list of links, then leave you to guess.".split(" ");

const SCATTER_ITEMS = [
  {
    title: "14 open browser tabs",
    sub: "Conflicting eligibility blogs",
    initX: -18,
    initY: -10,
    rot: -4.5,
  },
  {
    title: "income_scan_final_v2.pdf",
    sub: "Unmapped · Wrong format?",
    initX: 22,
    initY: 6,
    rot: 3.5,
  },
  {
    title: "Deadline: Oct 15 or Nov 02?",
    sub: "Outdated forum screenshot",
    initX: -12,
    initY: 14,
    rot: 2.8,
  },
  {
    title: "CGPA 3.65 vs 3.45",
    sub: "Unnoticed transcript conflict",
    initX: 16,
    initY: -8,
    rot: -3.2,
  },
];

export function ProblemSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wordsWrapRef = useRef<HTMLParagraphElement | null>(null);
  const scatterGroupRef = useRef<HTMLDivElement | null>(null);
  const orderedCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (wordsWrapRef.current) {
        const wordEls = wordsWrapRef.current.querySelectorAll("[data-word]");
        gsap.fromTo(
          wordEls,
          { opacity: 0.15 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: wordsWrapRef.current,
              start: "top 82%",
              end: "bottom 48%",
              scrub: 0.6,
            },
          }
        );
      }

      if (scatterGroupRef.current) {
        const cards =
          scatterGroupRef.current.querySelectorAll("[data-scatter-card]");
        cards.forEach((card, i) => {
          const cfg = SCATTER_ITEMS[i];
          gsap.fromTo(
            card,
            {
              x: cfg.initX,
              y: cfg.initY,
              rotation: cfg.rot,
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              ease: "none",
              scrollTrigger: {
                trigger: scatterGroupRef.current,
                start: "top 84%",
                end: "center 46%",
                scrub: 0.7,
              },
            }
          );
        });
      }

      if (orderedCardRef.current) {
        gsap.fromTo(
          orderedCardRef.current,
          {
            clipPath: "inset(14% 0% 0% 0% round 28px)",
            scale: 0.97,
            opacity: 0.65,
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 28px)",
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: orderedCardRef.current,
              start: "top 85%",
              end: "center 50%",
              scrub: 0.7,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="relative scroll-mt-16 overflow-hidden bg-[#F6F1E7] py-36 text-[#14201B] sm:py-44 lg:py-52"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <p className="lp-eyebrow text-[#9C7A3C]">The Real Friction</p>

        {/* Scroll-scrubbed word-by-word oversized serif statement */}
        <p
          ref={wordsWrapRef}
          className="lp-serif mt-8 max-w-5xl text-[clamp(2.5rem,6vw,5.4rem)] font-light leading-[1.03] tracking-[-0.01em] text-[#14201B]"
        >
          {STATEMENT_WORDS.map((word, idx) => (
            <span
              key={idx}
              data-word
              className={`mr-[0.26em] inline-block ${
                word.includes("guess") ? "italic text-[#9C7A3C]" : ""
              }`}
            >
              {word}
            </span>
          ))}
        </p>

        <GoldDivider className="my-16 sm:my-20" />

        {/* Asymmetric Before / After Scrubbed Composition */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Before: Chaotic scatter drifting */}
          <div className="min-w-0 lg:col-span-5">
            <div className="mb-6 flex items-center justify-between">
              <span className="lp-eyebrow text-[11px] text-[#5E6A63]">
                Before · Fragmented Preparation
              </span>
              <span className="text-[12px] text-[#C8553D]">Unverified</span>
            </div>

            <div ref={scatterGroupRef} className="space-y-3.5">
              {SCATTER_ITEMS.map((item) => (
                <div
                  key={item.title}
                  data-scatter-card
                  className="rounded-[22px] border border-[#14201B]/12 bg-[#FBF8F2] px-5 py-4 shadow-[0_18px_40px_-28px_rgba(13,18,16,0.18)] will-change-transform"
                >
                  <div className="text-[14px] font-medium text-[#14201B]">
                    {item.title}
                  </div>
                  <div className="mt-1 text-[12.5px] text-[#5E6A63]">
                    {item.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Center quiet directional bridge */}
          <div
            className="hidden flex-col items-center justify-center lg:col-span-1 lg:flex"
            aria-hidden="true"
          >
            <div className="h-24 w-px bg-gradient-to-b from-transparent via-[#C8A15A] to-transparent" />
            <span className="lp-serif my-3 text-xl italic text-[#9C7A3C]">
              &rarr;
            </span>
            <div className="h-24 w-px bg-gradient-to-b from-transparent via-[#C8A15A] to-transparent" />
          </div>

          {/* After: One calm ScholarshipApplicationCase */}
          <div className="min-w-0 lg:col-span-6">
            <div className="mb-6 flex items-center justify-between">
              <span className="lp-eyebrow text-[11px] text-[#9C7A3C]">
                After · One Calm Application Case
              </span>
              <span className="text-[12px] text-[#6FAE8E]">Structured</span>
            </div>

            <div
              ref={orderedCardRef}
              className="lp-surface-light rounded-[28px] p-7 sm:p-9"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E8E0CF] pb-6">
                <div>
                  <span className="lp-eyebrow text-[10px] text-[#9C7A3C]">
                    ScholarshipApplicationCase
                  </span>
                  <h3 className="lp-serif mt-1.5 text-[30px] font-normal leading-tight text-[#14201B]">
                    Every rule, document &amp; deadline in one calm place.
                  </h3>
                </div>
                <span className="rounded-full border border-[#6FAE8E]/40 bg-[#6FAE8E]/10 px-3.5 py-1 text-[11px] font-medium text-[#14201B]">
                  Single Source of Truth
                </span>
              </div>

              <div className="mt-6 space-y-3.5">
                {[
                  [
                    "Eligibility Evaluated",
                    "Every requirement linked to official provider source evidence",
                    "Verified",
                  ],
                  [
                    "Documents Mapped",
                    "Uploaded files matched directly against mandatory proofs",
                    "Tracked",
                  ],
                  [
                    "Prioritized Sequence",
                    "Tasks ordered by dependencies and deadline proximity",
                    "Planned",
                  ],
                ].map(([title, desc, tag]) => (
                  <div
                    key={title}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-[#14201B]/[0.08] bg-[#F6F1E7]/70 px-5 py-4"
                  >
                    <div>
                      <div className="text-[14px] font-medium text-[#14201B]">
                        {title}
                      </div>
                      <div className="mt-0.5 text-[13px] text-[#5E6A63]">
                        {desc}
                      </div>
                    </div>
                    <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9C7A3C]">
                      {tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
