"use client";

import { motion } from "framer-motion";

import { MOTION_EASE } from "./motionTokens";
import { ReadinessRing } from "./ReadinessRing";

export interface JourneyStage {
  index: number;
  code: string;
  title: string;
  agent: string;
  caption: string;
}

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    index: 0,
    code: "01",
    title: "Profile",
    agent: "ProfileAgent",
    caption:
      "Academic history, CGPA, domicile, and preferences normalized into one canonical StudentProfile — with missing fields marked honestly.",
  },
  {
    index: 1,
    code: "02",
    title: "Discovery",
    agent: "ScholarshipResearchAgent",
    caption:
      "Curated international programmes retrieved from the source-backed Scholarship Knowledge Layer rather than unverified scraping.",
  },
  {
    index: 2,
    code: "03",
    title: "Eligibility",
    agent: "EligibilityAgent",
    caption:
      "Every criterion evaluated transparently into Strong Match, Possible Match, or Not Eligible with linked official citations.",
  },
  {
    index: 3,
    code: "04",
    title: "Select Scholarship",
    agent: "Student Decision",
    caption:
      "You review matched rules and missing details, then explicitly choose which scholarship to pursue.",
  },
  {
    index: 4,
    code: "05",
    title: "Application Case",
    agent: "ApplicationCaseService",
    caption:
      "One calm ScholarshipApplicationCase becomes the single source of truth for every requirement, document, and deadline.",
  },
  {
    index: 5,
    code: "06",
    title: "Requirements",
    agent: "Knowledge Layer",
    caption:
      "Mandatory and optional conditions are unpacked with exact proof needed and official provider source references.",
  },
  {
    index: 6,
    code: "07",
    title: "Document Upload & Mapping",
    agent: "DocumentAgent",
    caption:
      "Uploaded PDFs and scans are parsed and snapped directly to the specific scholarship requirement they satisfy.",
  },
  {
    index: 7,
    code: "08",
    title: "Planning",
    agent: "ApplicationPlannerAgent",
    caption:
      "Requirements become an ordered sequence of tasks with explicit prerequisites so long-lead items start first.",
  },
  {
    index: 8,
    code: "09",
    title: "Readiness",
    agent: "ReadinessService",
    caption:
      "Your Readiness Score reflects actual satisfied requirements, verified documents, and open blockers — never an arbitrary percentage.",
  },
  {
    index: 9,
    code: "10",
    title: "Next Best Action",
    agent: "Decision Engine",
    caption:
      "Instead of a noisy checklist, ScholarshipPilot surfaces the single highest-impact blocking step and explains why.",
  },
  {
    index: 10,
    code: "11",
    title: "Deadline Monitoring",
    agent: "DeadlineService",
    caption:
      "Tracks official provider deadlines and smoothly elevates unfinished mandatory tasks as submission windows narrow.",
  },
  {
    index: 11,
    code: "12",
    title: "Final Verification",
    agent: "VerificationAgent",
    caption:
      "Cross-checks profile values against extracted document text, catching subtle inconsistencies before they cost an application.",
  },
  {
    index: 12,
    code: "13",
    title: "Application Ready",
    agent: "Verified & Student-Confirmed",
    caption:
      "All critical requirements satisfied, zero unresolved conflicts, every claim source-backed — ready for your own submission.",
  },
];

export function JourneyStageVisual({ stageIndex }: { stageIndex: number }) {
  switch (stageIndex) {
    case 0:
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#EFE9DB]/10 pb-3.5">
            <span className="lp-eyebrow text-[10px] text-[#C8A15A]">
              Normalized StudentProfile
            </span>
            <span className="text-[11px] text-[#6FAE8E]">Validated</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["Degree", "BS Software Eng."],
              ["CGPA", "3.65 / 4.00"],
              ["Domicile", "Punjab, Pakistan"],
              ["Target Field", "AI & Computing"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="rounded-2xl border border-[#EFE9DB]/10 bg-[#0D1210]/60 p-3.5"
              >
                <div className="text-[11px] text-[#8FA096]">{k}</div>
                <div className="mt-1 text-[14px] font-medium text-[#EFE9DB]">
                  {v}
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-[#D9A441]/30 bg-[#D9A441]/10 px-4 py-2.5 text-[12px] text-[#E3C98A]">
            Missing field preserved honestly: English test score (null)
          </div>
        </div>
      );

    case 1:
      return (
        <div className="space-y-3">
          <div className="lp-eyebrow mb-2 text-[10px] text-[#C8A15A]">
            Source-Grounded Discovery
          </div>
          {[
            ["HEC Need-Based Program", "Higher Education Commission", "Official Portal"],
            ["DAAD EPOS Postgraduate", "DAAD Germany", "Official Handbook"],
            ["Chevening Master's Award", "UK FCDO", "Official Guidelines"],
          ].map(([title, provider, source], i) => (
            <div
              key={title}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[#EFE9DB]/10 bg-[#0D1210]/55 px-4 py-3.5"
              style={{ opacity: 1 - i * 0.12 }}
            >
              <div>
                <div className="lp-serif text-[19px] text-[#EFE9DB]">
                  {title}
                </div>
                <div className="text-[12px] text-[#8FA096]">{provider}</div>
              </div>
              <span className="rounded-full border border-[#C8A15A]/35 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#E3C98A]">
                {source}
              </span>
            </div>
          ))}
        </div>
      );

    case 2:
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="lp-eyebrow text-[10px] text-[#C8A15A]">
              EligibilityResult
            </span>
            <span className="rounded-full border border-[#6FAE8E]/40 bg-[#6FAE8E]/15 px-3 py-1 text-[11px] font-medium text-[#6FAE8E]">
              Strong Match
            </span>
          </div>
          <div className="space-y-2.5">
            {[
              ["Academic Standing", "Satisfied", "#6FAE8E"],
              ["Field Alignment", "Satisfied", "#6FAE8E"],
              ["Financial Need Documentation", "Pending Proof", "#D9A441"],
            ].map(([label, state, color]) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-xl border border-[#EFE9DB]/10 bg-[#0D1210]/55 px-4 py-3 text-[13px]"
              >
                <span className="text-[#EFE9DB]">{label}</span>
                <span style={{ color }}>{state}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 3:
      return (
        <div className="space-y-5">
          <div className="lp-eyebrow text-[10px] text-[#C8A15A]">
            Target Programme Selected
          </div>
          <div className="rounded-2xl border border-[#C8A15A]/45 bg-[#14201B]/80 p-5 shadow-[inset_0_1px_0_rgba(227,201,138,0.18)]">
            <div className="lp-serif text-[26px] text-[#EFE9DB]">
              HEC Need-Based Scholarship
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-[#8FA096]">
              Confirmed by student. Initializing dedicated preparation case and
              loading source-verified requirements.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-[12px] text-[#E3C98A]">
              <span className="h-2 w-2 rounded-full bg-[#C8A15A]" />
              <span>Opening ScholarshipApplicationCase</span>
            </div>
          </div>
        </div>
      );

    case 4:
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#EFE9DB]/10 pb-3.5">
            <div>
              <div className="lp-eyebrow text-[10px] text-[#C8A15A]">
                ScholarshipApplicationCase
              </div>
              <div className="lp-serif mt-1 text-[23px] text-[#EFE9DB]">
                Unified Preparation Workspace
              </div>
            </div>
            <span className="rounded-full border border-[#EFE9DB]/15 px-3 py-1 text-[11px] text-[#EFE9DB]/80">
              In Progress
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              ["5", "Requirements"],
              ["4", "Documents"],
              ["6", "Ordered Tasks"],
            ].map(([num, lbl]) => (
              <div
                key={lbl}
                className="rounded-2xl border border-[#EFE9DB]/10 bg-[#0D1210]/60 py-4"
              >
                <div className="lp-numerals text-3xl font-light text-[#E3C98A]">
                  {num}
                </div>
                <div className="mt-1 text-[11px] text-[#8FA096]">{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      );

    case 5:
      return (
        <div className="space-y-2.5">
          <div className="lp-eyebrow mb-2 text-[10px] text-[#C8A15A]">
            Loaded ScholarshipRequirements
          </div>
          {[
            ["Academic Transcript", "Mandatory", "#C8A15A"],
            ["Verified Income Certificate", "Mandatory", "#C8A15A"],
            ["CNIC & Domicile Copy", "Mandatory", "#C8A15A"],
            ["Academic Reference Letter", "Recommended", "#8FA096"],
          ].map(([name, kind, color]) => (
            <div
              key={name}
              className="flex items-center justify-between rounded-xl border border-[#EFE9DB]/10 bg-[#0D1210]/55 px-4 py-3 text-[13px]"
            >
              <span className="text-[#EFE9DB]">{name}</span>
              <span
                className="text-[11px] uppercase tracking-[0.12em]"
                style={{ color }}
              >
                {kind}
              </span>
            </div>
          ))}
        </div>
      );

    case 6:
      // Document being scanned and snapped to a requirement
      return (
        <div className="space-y-4">
          <div className="lp-eyebrow text-[10px] text-[#C8A15A]">
            DocumentAgent · Scan &amp; Snap
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-[#C8A15A]/35 bg-[#0D1210]/80 p-4">
            <motion.div
              initial={{ top: "8%" }}
              animate={{ top: ["8%", "84%", "8%"] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-x-3 h-px bg-gradient-to-r from-transparent via-[#E3C98A] to-transparent shadow-[0_0_12px_#C8A15A]"
            />
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[13px] font-medium text-[#EFE9DB]">
                  transcript_uaf_sem7.pdf
                </div>
                <div className="mt-0.5 text-[11px] text-[#8FA096]">
                  Extracted CGPA, degree title, registrar seal
                </div>
              </div>
              <span className="text-[11px] text-[#E3C98A]">Parsing</span>
            </div>
          </div>
          <motion.div
            initial={{ y: -8, opacity: 0.4 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: MOTION_EASE.entranceBezier }}
            className="flex items-center justify-between rounded-2xl border border-[#6FAE8E]/40 bg-[#6FAE8E]/12 px-4 py-3.5"
          >
            <div>
              <div className="text-[12px] text-[#6FAE8E]">
                Snapped to Requirement
              </div>
              <div className="text-[14px] font-medium text-[#EFE9DB]">
                Official Academic Transcript
              </div>
            </div>
            <span className="rounded-full border border-[#6FAE8E]/40 px-3 py-1 text-[11px] text-[#6FAE8E]">
              Satisfied
            </span>
          </motion.div>
        </div>
      );

    case 7:
      return (
        <div className="space-y-3">
          <div className="lp-eyebrow mb-1 text-[10px] text-[#C8A15A]">
            Ordered ApplicationTasks
          </div>
          {[
            ["01", "Request Referee Letter", "Long lead time · Start first", "High"],
            ["02", "Obtain Income Certificate", "Depends on union council stamp", "Critical"],
            ["03", "Run Pre-Submission Check", "Depends on tasks 01 & 02", "Queued"],
          ].map(([step, task, dep, prio]) => (
            <div
              key={step}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#EFE9DB]/10 bg-[#0D1210]/55 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="lp-numerals text-lg text-[#C8A15A]">{step}</span>
                <div>
                  <div className="text-[13px] font-medium text-[#EFE9DB]">
                    {task}
                  </div>
                  <div className="text-[11px] text-[#8FA096]">{dep}</div>
                </div>
              </div>
              <span className="text-[11px] text-[#E3C98A]">{prio}</span>
            </div>
          ))}
        </div>
      );

    case 8:
      return (
        <div className="flex flex-col items-center justify-center gap-5 py-3 sm:flex-row sm:justify-between">
          <ReadinessRing value={78} size={136} strokeWidth={4} />
          <div className="space-y-2.5 text-center sm:max-w-[230px] sm:text-left">
            <div className="lp-eyebrow text-[10px] text-[#C8A15A]">
              Real-State Readiness
            </div>
            <div className="lp-serif text-[24px] leading-tight text-[#EFE9DB]">
              4 of 5 mandatory items satisfied
            </div>
            <p className="text-[12.5px] leading-relaxed text-[#8FA096]">
              Score updates live as documents map, tasks close, and verification
              warnings resolve.
            </p>
          </div>
        </div>
      );

    case 9:
      return (
        <div className="space-y-4">
          <div className="lp-eyebrow text-[10px] text-[#E3C98A]">
            Next Best Action
          </div>
          <div className="rounded-2xl border border-[#C8A15A]/45 bg-[#14201B]/90 p-5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#C8553D]">Blocking Readiness</span>
              <span className="text-[#8FA096]">Priority #1</span>
            </div>
            <div className="lp-serif mt-2 text-[26px] text-[#EFE9DB]">
              Upload Verified Income Certificate
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-[#8FA096]">
              Chosen because it is mandatory, currently missing, blocks final
              verification, and carries the nearest deadline risk.
            </p>
          </div>
        </div>
      );

    case 10:
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="lp-eyebrow text-[10px] text-[#C8A15A]">
              Deadline Monitoring
            </span>
            <span className="text-[12px] text-[#D9A441]">Escalated Priority</span>
          </div>
          <div className="rounded-2xl border border-[#D9A441]/35 bg-[#D9A441]/10 p-5">
            <div className="flex items-baseline justify-between">
              <span className="lp-numerals text-5xl font-light text-[#E3C98A]">
                05
              </span>
              <span className="lp-eyebrow text-[10px] text-[#EFE9DB]/80">
                Days Remaining
              </span>
            </div>
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#0D1210]/60">
              <div className="h-full w-4/5 rounded-full bg-[#D9A441]" />
            </div>
            <p className="mt-3 text-[12px] text-[#EFE9DB]/80">
              Incomplete mandatory tasks automatically promoted to top focus.
            </p>
          </div>
        </div>
      );

    case 11:
      // CGPA 3.65 vs 3.45 mismatch flagged in coral (#C8553D)
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="lp-eyebrow text-[10px] text-[#C8553D]">
              Inconsistency Flagged
            </span>
            <span className="rounded-full border border-[#C8553D]/45 bg-[#C8553D]/15 px-3 py-1 text-[11px] font-medium text-[#C8553D]">
              Blocker
            </span>
          </div>
          <div className="rounded-2xl border border-[#C8553D]/45 bg-[#C8553D]/10 p-5">
            <div className="text-[14px] font-medium text-[#EFE9DB]">
              CGPA Mismatch Detected Before Submission
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#EFE9DB]/10 bg-[#0D1210]/70 p-3.5">
                <div className="text-[11px] text-[#8FA096]">StudentProfile</div>
                <div className="lp-numerals mt-1 text-3xl font-light text-[#EFE9DB]">
                  3.65
                </div>
              </div>
              <div className="rounded-xl border border-[#C8553D]/45 bg-[#0D1210]/70 p-3.5">
                <div className="text-[11px] text-[#C8553D]">
                  Uploaded Transcript
                </div>
                <div className="lp-numerals mt-1 text-3xl font-light text-[#C8553D]">
                  3.45
                </div>
              </div>
            </div>
            <p className="mt-3 text-[12px] leading-relaxed text-[#EFE9DB]/80">
              Reconcile your profile CGPA with the official transcript before
              finalizing your application.
            </p>
          </div>
        </div>
      );

    default:
      // Stage 13: Final "Application Ready" seal drawing itself in gold
      return (
        <div className="flex flex-col items-center justify-center py-4 text-center">
          <svg viewBox="0 0 132 132" className="h-32 w-32" fill="none">
            <motion.circle
              cx="66"
              cy="66"
              r="58"
              stroke="#C8A15A"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.7 }}
              transition={{ duration: 1.1, ease: MOTION_EASE.entranceBezier }}
            />
            <motion.circle
              cx="66"
              cy="66"
              r="48"
              stroke="#E3C98A"
              strokeWidth="1.6"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.0, ease: MOTION_EASE.entranceBezier }}
            />
            <motion.path
              d="M46 67 L60 81 L88 51"
              stroke="#E3C98A"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 0.75,
                delay: 0.35,
                ease: MOTION_EASE.entranceBezier,
              }}
            />
          </svg>
          <div className="lp-eyebrow mt-3 text-[11px] text-[#E3C98A]">
            Application Ready
          </div>
          <p className="mt-1.5 max-w-xs text-[13px] text-[#8FA096]">
            All mandatory requirements satisfied and verified. Ready for your
            explicit final submission.
          </p>
        </div>
      );
  }
}
