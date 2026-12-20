"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { MOTION_EASE } from "./motionTokens";
import { BodyReveal, MaskedLines } from "./TextReveal";

interface CriterionEvidence {
  id: string;
  rule: string;
  studentValue: string;
  status: "Satisfied" | "Missing" | "Unverified";
  sourceTitle: string;
  sourceClause: string;
  sourceUrl: string;
  excerpt: string;
  verified: boolean;
}

const CRITERIA: CriterionEvidence[] = [
  {
    id: "cgpa",
    rule: "Minimum Academic Standing",
    studentValue: "Profile CGPA: 3.65 / 4.00",
    status: "Satisfied",
    sourceTitle: "HEC Need-Based Guidelines 2026",
    sourceClause: "Section 3.1 · Academic Eligibility",
    sourceUrl: "hec.gov.pk/scholarships/need-based",
    excerpt:
      "Applicants enrolled in recognized public-sector undergraduate programmes must maintain satisfactory academic standing as certified by their university.",
    verified: true,
  },
  {
    id: "income",
    rule: "Verified Family Income Proof",
    studentValue: "Document missing from case",
    status: "Missing",
    sourceTitle: "HEC Need-Based Guidelines 2026",
    sourceClause: "Section 4.2 · Financial Documentation",
    sourceUrl: "hec.gov.pk/scholarships/need-based",
    excerpt:
      "A verified salary slip, pension record, or union council income certificate is mandatory for the Institutional Scholarship Award Committee review.",
    verified: true,
  },
  {
    id: "domicile",
    rule: "Nationality & Enrollment Status",
    studentValue: "Pakistani · Full-time BS Student",
    status: "Satisfied",
    sourceTitle: "HEC Need-Based Guidelines 2026",
    sourceClause: "Section 2.0 · Applicant Scope",
    sourceUrl: "hec.gov.pk/scholarships/need-based",
    excerpt:
      "Open to Pakistani nationals admitted on merit in participating public-sector universities for undergraduate degree programmes.",
    verified: true,
  },
  {
    id: "stipend",
    rule: "Hostel Stipend Allowance",
    studentValue: "Not specified in current official notice",
    status: "Unverified",
    sourceTitle: "No Official Source Clause Found",
    sourceClause: "Explicit Uncertainty · Zero Fabrication",
    sourceUrl: "Confirm directly on official provider portal",
    excerpt:
      "ScholarshipPilot could not verify the current cycle's hostel stipend amount from an official document. Rather than guessing, this item is marked Unverified.",
    verified: false,
  },
];

const STATUS_STYLE = {
  Satisfied: {
    color: "#2C6B4F",
    bg: "rgba(111, 174, 142, 0.16)",
    border: "rgba(111, 174, 142, 0.42)",
  },
  Missing: {
    color: "#A8412C",
    bg: "rgba(200, 85, 61, 0.12)",
    border: "rgba(200, 85, 61, 0.38)",
  },
  Unverified: {
    color: "#8D6821",
    bg: "rgba(217, 164, 65, 0.16)",
    border: "rgba(217, 164, 65, 0.45)",
  },
};

export function EvidenceSection() {
  const [activeId, setActiveId] = useState<string>(CRITERIA[0].id);
  const active = CRITERIA.find((c) => c.id === activeId) ?? CRITERIA[0];

  return (
    <section
      id="evidence"
      className="relative scroll-mt-16 overflow-hidden bg-[#F6F1E7] py-36 text-[#14201B] sm:py-44 lg:py-52"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left 5 cols: Editorial narrative */}
          <div className="min-w-0 lg:col-span-5 lg:sticky lg:top-32">
            <p className="lp-eyebrow text-[#9C7A3C]">Evidence, Not Guesses</p>

            <MaskedLines
              as="h2"
              className="lp-serif mt-5 text-[clamp(2.6rem,5vw,4.6rem)] font-light leading-[1.01] tracking-[-0.01em] text-[#14201B]"
              lines={[
                "Every rule",
                <span key="e2">
                  carries its{" "}
                  <span className="italic text-[#9C7A3C]">source.</span>
                </span>,
              ]}
            />

            <BodyReveal className="mt-7 space-y-4 text-[17px] leading-[1.68] text-[#5E6A63]">
              <p>
                Generic AI tools invent CGPA thresholds, guess deadlines, and
                present assumptions as fact. ScholarshipPilot anchors every
                eligibility decision to verifiable{" "}
                <span className="font-medium text-[#14201B]">
                  SourceEvidence
                </span>
                .
              </p>
              <p>
                Hover or select any criterion to inspect its official clause —
                and see how missing proof is transparently marked{" "}
                <span className="font-medium text-[#14201B]">Unverified</span>{" "}
                rather than fabricated.
              </p>
            </BodyReveal>
          </div>

          {/* Right 7 cols: Interactive EligibilityResult + SourceEvidence Drawer */}
          <div className="min-w-0 lg:col-span-7">
            <div className="lp-surface-light rounded-[28px] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E0CF] pb-5">
                <div>
                  <div className="lp-eyebrow text-[10px] text-[#9C7A3C]">
                    Interactive EligibilityResult
                  </div>
                  <h3 className="lp-serif mt-1 text-[28px] font-normal text-[#14201B]">
                    HEC Need-Based Program
                  </h3>
                </div>
                <span className="rounded-full border border-[#6FAE8E]/45 bg-[#6FAE8E]/15 px-3.5 py-1 text-[12px] font-medium text-[#14201B]">
                  Strong Match · Hover criteria
                </span>
              </div>

              <div className="mt-6 space-y-2.5">
                {CRITERIA.map((item) => {
                  const isSelected = item.id === activeId;
                  const s = STATUS_STYLE[item.status];

                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-cursor="View"
                      onMouseEnter={() => setActiveId(item.id)}
                      onFocus={() => setActiveId(item.id)}
                      onClick={() => setActiveId(item.id)}
                      aria-pressed={isSelected}
                      className={`group flex w-full flex-wrap items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left transition-all duration-300 ${
                        isSelected
                          ? "border-[#C8A15A]/70 bg-[#F6F1E7] shadow-[0_14px_34px_-24px_rgba(13,18,16,0.22)]"
                          : "border-[#14201B]/[0.08] bg-transparent hover:border-[#C8A15A]/40 hover:bg-[#F6F1E7]/50"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-[14.5px] font-medium text-[#14201B]">
                          {item.rule}
                        </div>
                        <div className="mt-0.5 text-[12.5px] text-[#5E6A63]">
                          {item.studentValue}
                        </div>
                      </div>
                      <span
                        className="shrink-0 rounded-full px-3 py-1 text-[11px] font-medium"
                        style={{
                          color: s.color,
                          backgroundColor: s.bg,
                          border: `1px solid ${s.border}`,
                        }}
                      >
                        {item.status}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Gold SVG connector + sliding SourceEvidence card */}
              <div className="relative mt-5 pt-5">
                <svg
                  viewBox="0 0 600 28"
                  className="mb-2 h-7 w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 48 0 L 48 14 L 552 14 L 552 28"
                    stroke="#C8A15A"
                    strokeWidth="1.2"
                    strokeOpacity="0.65"
                  />
                  <circle cx="48" cy="3" r="3" fill="#C8A15A" />
                  <circle cx="552" cy="25" r="3" fill="#C8A15A" />
                </svg>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{
                      duration: 0.45,
                      ease: MOTION_EASE.entranceBezier,
                    }}
                    className={`rounded-[22px] border p-5 sm:p-6 ${
                      active.verified
                        ? "border-[#C8A15A]/45 bg-[#14201B] text-[#EFE9DB]"
                        : "border-[#D9A441]/55 bg-[#FBF8F2] text-[#14201B]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`lp-eyebrow text-[10px] ${
                          active.verified
                            ? "text-[#E3C98A]"
                            : "text-[#8D6821]"
                        }`}
                      >
                        {active.verified
                          ? "Official SourceEvidence"
                          : "Unverified State"}
                      </span>
                      <span
                        className={`text-[11.5px] ${
                          active.verified
                            ? "text-[#8FA096]"
                            : "text-[#5E6A63]"
                        }`}
                      >
                        {active.sourceClause}
                      </span>
                    </div>

                    <div className="lp-serif mt-2 text-[22px] font-normal">
                      {active.sourceTitle}
                    </div>

                    <p
                      className={`mt-2.5 text-[13.5px] leading-[1.65] ${
                        active.verified
                          ? "text-[#EFE9DB]/80"
                          : "text-[#5E6A63]"
                      }`}
                    >
                      &ldquo;{active.excerpt}&rdquo;
                    </p>

                    <div
                      className={`mt-4 flex items-center justify-between border-t pt-3 text-[12px] ${
                        active.verified
                          ? "border-[#EFE9DB]/12 text-[#E3C98A]"
                          : "border-[#E8E0CF] text-[#8D6821]"
                      }`}
                    >
                      <span>Official Source Reference</span>
                      <span className="truncate">{active.sourceUrl}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
