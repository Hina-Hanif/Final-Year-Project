"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import { MOTION_EASE, prefersReducedMotion } from "./motionTokens";
import { BodyReveal, MaskedLines } from "./TextReveal";

interface AgentNode {
  id: string;
  name: string;
  short: string;
  x: number;
  y: number;
  input: string;
  processing: string;
  output: string;
}

const AGENTS: AgentNode[] = [
  {
    id: "profile",
    name: "ProfileAgent",
    short: "Profile",
    x: 92,
    y: 120,
    input: "ProfileInput (degree, CGPA, domicile, preferences)",
    processing: "Validates, normalizes & flags missing optional fields",
    output: "Structured StudentProfile",
  },
  {
    id: "research",
    name: "ScholarshipResearchAgent",
    short: "Research",
    x: 245,
    y: 54,
    input: "StudentProfile + discovery request",
    processing: "Retrieves curated programmes with official citations",
    output: "Scholarship + ScholarshipRequirement + SourceEvidence",
  },
  {
    id: "eligibility",
    name: "EligibilityAgent",
    short: "Eligibility",
    x: 410,
    y: 108,
    input: "StudentProfile + Scholarship + Requirements",
    processing: "Evaluates criteria transparently without hallucination",
    output: "EligibilityResult (Match, Reasons, Missing Info)",
  },
  {
    id: "document",
    name: "DocumentAgent",
    short: "Documents",
    x: 170,
    y: 238,
    input: "StudentDocument + ScholarshipRequirement",
    processing: "Parses text, maps proof & flags mandatory blockers",
    output: "Requirement Status (Satisfied / Missing Blocker)",
  },
  {
    id: "planner",
    name: "ApplicationPlannerAgent",
    short: "Planner",
    x: 340,
    y: 256,
    input: "ScholarshipApplicationCase + Requirements",
    processing: "Builds dependency-ordered, deadline-aware plan",
    output: "Ordered ApplicationTask[]",
  },
  {
    id: "verification",
    name: "VerificationAgent",
    short: "Verification",
    x: 495,
    y: 198,
    input: "Complete ScholarshipApplicationCase",
    processing: "Cross-checks profile, documents, claims & blockers",
    output: "VerificationResult (Ready / Not Ready)",
  },
];

const EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [2, 5],
];

const ACTIVITY_LINES = [
  "ProfileAgent normalized StudentProfile. Missing optional field: English score.",
  "ScholarshipResearchAgent attached SourceEvidence to 5 HEC requirements.",
  "EligibilityAgent classified HEC Need-Based Program as Strong Match.",
  "DocumentAgent mapped transcript.pdf to Academic Transcript. Satisfied.",
  "ApplicationPlannerAgent ordered 6 tasks with referee lead-time priority.",
  "VerificationAgent flagged CGPA discrepancy (3.65 vs 3.45) for student review.",
];

export function SixAgentsSection() {
  const [selectedIdx, setSelectedIdx] = useState<number>(3);
  const [logCount, setLogCount] = useState<number>(3);
  const [typedText, setTypedText] = useState<string>("");

  const activeAgent = AGENTS[selectedIdx];

  // Calm live typing activity log
  useEffect(() => {
    if (prefersReducedMotion()) {
      setLogCount(ACTIVITY_LINES.length);
      setTypedText("");
      return;
    }

    let lineIdx = 0;
    let charIdx = 0;
    let timer = 0;

    const step = () => {
      const targetLine = ACTIVITY_LINES[lineIdx];
      if (charIdx <= targetLine.length) {
        setTypedText(targetLine.slice(0, charIdx));
        charIdx += 1;
        timer = window.setTimeout(step, 28);
      } else {
        setLogCount((prev) =>
          prev < ACTIVITY_LINES.length ? prev + 1 : 1
        );
        lineIdx = (lineIdx + 1) % ACTIVITY_LINES.length;
        charIdx = 0;
        timer = window.setTimeout(step, 1650);
      }
    };

    timer = window.setTimeout(step, 700);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      id="agents"
      className="lp-grain relative scroll-mt-16 overflow-hidden bg-[#14201B] py-36 text-[#EFE9DB] sm:py-44 lg:py-52"
    >
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="lp-eyebrow text-[#C8A15A]">Specialized Architecture</p>
          <MaskedLines
            as="h2"
            className="lp-serif mt-4 text-[clamp(2.6rem,5.2vw,4.8rem)] font-light leading-[1.01] tracking-[-0.01em] text-[#EFE9DB]"
            lines={[
              <span key="a1">
                Six focused agents,{" "}
                <span className="italic text-[#E3C98A]">one</span> workflow.
              </span>,
            ]}
          />
          <BodyReveal className="mt-6 text-[17px] leading-[1.68] text-[#8FA096]">
            Instead of one monolithic prompt, ScholarshipPilot separates every
            stage into a strictly typed agent with a clear{" "}
            <span className="text-[#EFE9DB]">
              Input &rarr; Processing &rarr; Output
            </span>{" "}
            contract. Hover or select any node in the constellation.
          </BodyReveal>
        </div>

        <div className="mt-16 grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 cols: Interactive Gold Constellation */}
          <div className="min-w-0 lg:col-span-7">
            <div className="lp-surface-dark relative overflow-hidden rounded-[28px] p-5 sm:p-8">
              <svg
                viewBox="0 0 580 315"
                className="h-auto w-full"
                fill="none"
                role="img"
                aria-label="Constellation of the six ScholarshipPilot AI agents"
              >
                {/* Workflow Edges + Travelling Gold Light Packets */}
                {EDGES.map(([fromIdx, toIdx], edgeIndex) => {
                  const a = AGENTS[fromIdx];
                  const b = AGENTS[toIdx];
                  const isConnected =
                    selectedIdx === fromIdx || selectedIdx === toIdx;
                  const pathId = `agent-edge-${edgeIndex}`;
                  const d = `M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${(a.y + b.y) / 2 - 22} ${b.x} ${b.y}`;

                  return (
                    <g key={pathId}>
                      <path
                        id={pathId}
                        d={d}
                        stroke={isConnected ? "#E3C98A" : "#C8A15A"}
                        strokeOpacity={isConnected ? 0.65 : 0.16}
                        strokeWidth={isConnected ? 1.5 : 1}
                        style={{ transition: "all 400ms ease" }}
                      />
                      <circle
                        r={isConnected ? 2.8 : 1.8}
                        fill="#E3C98A"
                        opacity={isConnected ? 0.95 : 0.35}
                      >
                        <animateMotion
                          dur={`${3.6 + edgeIndex * 0.45}s`}
                          repeatCount="indefinite"
                          path={d}
                        />
                      </circle>
                    </g>
                  );
                })}

                {/* Six Interactive Agent Nodes */}
                {AGENTS.map((agent, idx) => {
                  const isActive = idx === selectedIdx;
                  const isNeighbor = EDGES.some(
                    ([u, v]) =>
                      (u === selectedIdx && v === idx) ||
                      (v === selectedIdx && u === idx)
                  );
                  const dimmed = !isActive && !isNeighbor;

                  return (
                    <g
                      key={agent.id}
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={() => setSelectedIdx(idx)}
                      className="cursor-pointer"
                      data-cursor="Explore"
                      style={{
                        opacity: dimmed ? 0.35 : 1,
                        transition: "opacity 400ms ease",
                      }}
                    >
                      {isActive ? (
                        <circle
                          cx={agent.x}
                          cy={agent.y}
                          r="26"
                          fill="rgba(200, 161, 90, 0.12)"
                          stroke="rgba(227, 201, 138, 0.45)"
                          strokeWidth="1"
                        />
                      ) : null}
                      <circle
                        cx={agent.x}
                        cy={agent.y}
                        r={isActive ? 11 : 7.5}
                        fill={isActive ? "#C8A15A" : "#0D1210"}
                        stroke={isActive ? "#E3C98A" : "#C8A15A"}
                        strokeWidth="1.5"
                      />
                      <text
                        x={agent.x}
                        y={agent.y + (idx === 1 ? -18 : 28)}
                        textAnchor="middle"
                        fill={isActive ? "#EFE9DB" : "#8FA096"}
                        fontSize="12"
                        style={{
                          fontFamily: "var(--font-cormorant), Georgia, serif",
                          letterSpacing: "0.02em",
                        }}
                      >
                        {agent.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Accessible keyboard pills beneath SVG */}
              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#EFE9DB]/10 pt-4">
                {AGENTS.map((agent, idx) => (
                  <button
                    key={agent.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    data-cursor="Explore"
                    className={`rounded-full px-3 py-1.5 text-[11.5px] transition-all duration-300 ${
                      idx === selectedIdx
                        ? "border border-[#C8A15A]/75 bg-[#C8A15A]/15 text-[#E3C98A]"
                        : "border border-[#24362F] text-[#8FA096] hover:border-[#C8A15A]/35 hover:text-[#EFE9DB]"
                    }`}
                  >
                    {agent.short}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 cols: Gliding Agent Contract Card + Calm Activity Log */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div className="lp-surface-dark rounded-[28px] p-6 sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeAgent.id}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{
                    duration: 0.45,
                    ease: MOTION_EASE.entranceBezier,
                  }}
                >
                  <div className="lp-eyebrow text-[10px] text-[#C8A15A]">
                    Selected Agent Contract
                  </div>
                  <h3 className="lp-serif mt-2 text-[30px] font-normal text-[#EFE9DB]">
                    {activeAgent.name}
                  </h3>

                  <div className="mt-5 space-y-3.5">
                    {[
                      ["Input", activeAgent.input],
                      ["Processing", activeAgent.processing],
                      ["Structured Output", activeAgent.output],
                    ].map(([label, desc]) => (
                      <div
                        key={label}
                        className="rounded-2xl border border-[#EFE9DB]/[0.08] bg-[#0D1210]/55 px-4 py-3.5"
                      >
                        <div className="lp-eyebrow text-[10px] text-[#8FA096]">
                          {label}
                        </div>
                        <div className="mt-1 text-[13.5px] leading-relaxed text-[#EFE9DB]">
                          {desc}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Calm Live Activity Log */}
            <div className="rounded-[24px] border border-[#EFE9DB]/10 bg-[#0D1210]/70 p-6">
              <div className="mb-3.5 flex items-center justify-between">
                <span className="lp-eyebrow text-[10px] text-[#C8A15A]">
                  Orchestration Stream
                </span>
                <span className="inline-flex items-center gap-2 text-[11px] text-[#6FAE8E]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6FAE8E]" />
                  <span>Calm Trace</span>
                </span>
              </div>

              <div className="space-y-2.5 text-[12.5px] leading-relaxed text-[#8FA096]">
                {ACTIVITY_LINES.slice(0, Math.min(3, logCount)).map((line) => (
                  <div
                    key={line}
                    className="border-l border-[#24362F] pl-3 text-[#EFE9DB]/75"
                  >
                    {line}
                  </div>
                ))}
                {typedText ? (
                  <div className="border-l border-[#C8A15A] pl-3 text-[#E3C98A]">
                    {typedText}
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-3.5 w-px bg-[#E3C98A] align-middle"
                    />
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
