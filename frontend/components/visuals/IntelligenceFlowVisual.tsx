"use client";

import { useState } from "react";

interface PipelineStage {
  step: string;
  label: string;
  shortTag: string;
  agent: string;
  summary: string;
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: "01",
    label: "Student Profile",
    shortTag: "Normalize",
    agent: "ProfileAgent",
    summary:
      "Validates and normalizes academic background, CGPA, and preferences while reporting missing fields honestly.",
  },
  {
    step: "02",
    label: "AI Analysis",
    shortTag: "Contracts",
    agent: "Structured Contracts",
    summary:
      "Routes typed student data through source-grounded reasoning contracts without fabricating requirements.",
  },
  {
    step: "03",
    label: "Scholarship Matching",
    shortTag: "Research",
    agent: "ScholarshipResearchAgent",
    summary:
      "Retrieves international programmes paired with verified official SourceEvidence references.",
  },
  {
    step: "04",
    label: "Eligibility",
    shortTag: "Evaluate",
    agent: "EligibilityAgent",
    summary:
      "Evaluates transparent Strong Match, Possible Match, or Not Eligible outcomes with clear reasoning.",
  },
  {
    step: "05",
    label: "Application Readiness",
    shortTag: "Verify",
    agent: "Planner & Verification",
    summary:
      "Maps documents, organizes prioritized tasks, and runs final pre-submission consistency verification.",
  },
];

export function IntelligenceFlowVisual() {
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const activeStage = PIPELINE_STAGES[activeIndex];

  return (
    <div className="relative min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-obsidian-900/90 p-4 shadow-inner sm:p-5">
      {/* Subtle architectural coordinate overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-obsidian-grid opacity-75"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-jade-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 left-8 h-36 w-36 rounded-full bg-champagne-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative min-w-0">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-jade-400 animate-pulse-soft"
              aria-hidden="true"
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-200/80">
              Decision Pipeline
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-champagne-300/85">
            Source-Grounded
          </span>
        </div>

        {/* Animated SVG connection topology */}
        <div className="relative mb-4 overflow-hidden rounded-xl border border-white/[0.07] bg-obsidian-950/75 px-2.5 py-3">
          <svg
            viewBox="0 0 460 104"
            className="h-20 w-full"
            role="img"
            aria-label="Animated visualization of the ScholarshipPilot AI decision-support pipeline from Student Profile to Application Readiness"
          >
            {/* Base track */}
            <path
              d="M 40 52 C 95 52, 100 30, 145 30 C 190 30, 195 52, 230 52 C 265 52, 270 74, 315 74 C 360 74, 365 52, 420 52"
              fill="none"
              stroke="rgba(255, 255, 255, 0.12)"
              strokeWidth="1.5"
            />
            {/* Flowing jade signal */}
            <path
              d="M 40 52 C 95 52, 100 30, 145 30 C 190 30, 195 52, 230 52 C 265 52, 270 74, 315 74 C 360 74, 365 52, 420 52"
              fill="none"
              stroke="#38A87E"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="18 102"
              className="animate-signal-flow"
            />
            {/* Subtle secondary champagne signal */}
            <path
              d="M 40 52 C 95 52, 100 30, 145 30 C 190 30, 195 52, 230 52 C 265 52, 270 74, 315 74 C 360 74, 365 52, 420 52"
              fill="none"
              stroke="#D8B97D"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="8 112"
              style={{ animationDelay: "-1.8s" }}
              className="animate-signal-flow"
            />

            {/* Central AI analysis orbital ring */}
            <g className="origin-[145px_30px] animate-orbit-slow">
              <circle
                cx="145"
                cy="30"
                r="19"
                fill="none"
                stroke="rgba(56, 168, 126, 0.28)"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
            </g>

            {/* Pipeline Nodes */}
            {[
              { x: 40, y: 52, idx: 0 },
              { x: 145, y: 30, idx: 1 },
              { x: 230, y: 52, idx: 2 },
              { x: 315, y: 74, idx: 3 },
              { x: 420, y: 52, idx: 4 },
            ].map((node) => {
              const isSelected = activeIndex === node.idx;
              return (
                <g key={node.idx}>
                  {isSelected ? (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="12"
                      fill="rgba(56, 168, 126, 0.16)"
                      stroke="rgba(216, 185, 125, 0.55)"
                      strokeWidth="1"
                    />
                  ) : null}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isSelected ? 6 : 4.5}
                    fill={isSelected ? "#38A87E" : "#1A2320"}
                    stroke={isSelected ? "#FAF8F4" : "rgba(216, 185, 125, 0.65)"}
                    strokeWidth="1.5"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Interactive Stage Selector */}
        <div
          className="space-y-1"
          role="tablist"
          aria-label="Architecture stages"
        >
          {PIPELINE_STAGES.map((stage, index) => {
            const isSelected = activeIndex === index;
            return (
              <button
                key={stage.step}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition-all duration-200 ease-out-expo ${
                  isSelected
                    ? "border-jade-500/45 bg-white/[0.06] text-ivory-50"
                    : "border-transparent bg-transparent text-ivory-200/65 hover:border-white/10 hover:bg-white/[0.03] hover:text-ivory-100"
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`shrink-0 font-mono text-[11px] font-semibold ${
                      isSelected ? "text-champagne-300" : "text-ivory-200/40"
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span className="text-[13px] font-medium leading-snug">
                    {stage.label}
                  </span>
                </div>
                <span
                  className={`shrink-0 font-mono text-[10px] uppercase tracking-wider ${
                    isSelected ? "text-jade-400" : "text-ivory-200/35"
                  }`}
                >
                  {stage.shortTag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Explanation */}
        <div className="mt-3.5 rounded-xl border border-white/[0.08] bg-obsidian-950/75 px-3.5 py-3">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[11px]">
            <span className="font-medium text-champagne-300">
              Stage {activeStage.step} · {activeStage.label}
            </span>
            <span className="font-mono text-jade-400">{activeStage.agent}</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-ivory-200/75">
            {activeStage.summary}
          </p>
        </div>
      </div>
    </div>
  );
}
