"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { MagneticButton } from "./MagneticButton";
import { MOTION_EASE } from "./motionTokens";
import { ReadinessRing } from "./ReadinessRing";
import { BodyReveal, MaskedLines } from "./TextReveal";

interface DemoRequirement {
  id: string;
  label: string;
  detail: string;
  weight: number;
  mandatory: boolean;
  actionTitle: string;
  actionWhy: string;
  initialDone: boolean;
}

const DEMO_ITEMS: DemoRequirement[] = [
  {
    id: "transcript",
    label: "Official Academic Transcript",
    detail: "transcript_uaf.pdf · Mapped & verified",
    weight: 30,
    mandatory: true,
    actionTitle: "Upload Official Academic Transcript",
    actionWhy: "Mandatory proof of current CGPA and degree standing.",
    initialDone: true,
  },
  {
    id: "cnic",
    label: "CNIC & Domicile Copy",
    detail: "Matched against StudentProfile identity",
    weight: 22,
    mandatory: true,
    actionTitle: "Attach CNIC & Domicile Record",
    actionWhy: "Confirms national eligibility for HEC Need-Based review.",
    initialDone: true,
  },
  {
    id: "statement",
    label: "Personal Statement Outline",
    detail: "Draft attached and aligned with target field",
    weight: 20,
    mandatory: false,
    actionTitle: "Finalize Personal Statement",
    actionWhy: "Strengthens committee evaluation alongside academic proof.",
    initialDone: true,
  },
  {
    id: "income",
    label: "Verified Income Certificate",
    detail: "Mandatory financial proof · Blocking readiness",
    weight: 18,
    mandatory: true,
    actionTitle: "Upload Income Certificate",
    actionWhy:
      "Mandatory blocker with 5 days remaining before the portal closes.",
    initialDone: false,
  },
  {
    id: "referee",
    label: "Faculty Reference Letter",
    detail: "Academic supervisor endorsement",
    weight: 10,
    mandatory: false,
    actionTitle: "Confirm Faculty Reference Letter",
    actionWhy: "Final supporting document to reach 100% Application Ready.",
    initialDone: false,
  },
];

export function LiveReadinessDemoSection() {
  const [completed, setCompleted] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(DEMO_ITEMS.map((item) => [item.id, item.initialDone]))
  );
  const [sampleUploaded, setSampleUploaded] = useState(false);

  const readiness = DEMO_ITEMS.reduce(
    (sum, item) => sum + (completed[item.id] ? item.weight : 0),
    0
  );
  const isReady = readiness === 100;

  const nextBlocking =
    DEMO_ITEMS.find((item) => item.mandatory && !completed[item.id]) ??
    DEMO_ITEMS.find((item) => !completed[item.id]) ??
    null;

  function toggleItem(id: string) {
    setCompleted((prev) => ({ ...prev, [id]: !prev[id] }));
    if (id === "income" && completed[id]) {
      setSampleUploaded(false);
    }
  }

  function handleUploadSample() {
    setSampleUploaded(true);
    setCompleted((prev) => ({ ...prev, income: true }));
  }

  function handleCompleteAll() {
    setSampleUploaded(true);
    setCompleted(Object.fromEntries(DEMO_ITEMS.map((i) => [i.id, true])));
  }

  function handleResetDemo() {
    setSampleUploaded(false);
    setCompleted(
      Object.fromEntries(DEMO_ITEMS.map((i) => [i.id, i.initialDone]))
    );
  }

  return (
    <section
      id="live-demo"
      className="relative scroll-mt-16 overflow-hidden bg-[#F6F1E7] py-36 text-[#14201B] sm:py-44 lg:py-52"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="lp-eyebrow text-[#9C7A3C]">Interactive Readiness</p>
            <MaskedLines
              as="h2"
              className="lp-serif mt-4 text-[clamp(2.6rem,5.2vw,4.7rem)] font-light leading-[1.01] tracking-[-0.01em] text-[#14201B]"
              lines={[
                <span key="d1">
                  Watch readiness respond in{" "}
                  <span className="italic text-[#9C7A3C]">real time.</span>
                </span>,
              ]}
            />
          </div>

          <BodyReveal className="max-w-md text-[16px] leading-[1.65] text-[#5E6A63]">
            Toggle any requirement or attach the sample income certificate to
            see how the Readiness Ring and Next Best Action recalculate smoothly
            from 72% to 100%.
          </BodyReveal>
        </div>

        {/* Main Interactive Editorial Widget */}
        <div className="lp-surface-light relative mt-14 overflow-hidden rounded-[32px] p-6 sm:p-10 lg:p-12">
          {/* Soft gold light sweep on 100% completion (no confetti) */}
          {isReady ? (
            <div
              key="ready-sheen"
              aria-hidden="true"
              className="lp-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#E3C98A]/30 to-transparent"
            />
          ) : null}

          <div className="relative grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 7 cols: Interactive Requirements & Sample Upload */}
            <div className="min-w-0 lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <span className="lp-eyebrow text-[11px] text-[#9C7A3C]">
                  HEC Need-Based Checklist
                </span>
                <div className="flex items-center gap-3 text-[12px]">
                  <button
                    type="button"
                    onClick={handleCompleteAll}
                    data-cursor="Explore"
                    className="text-[#9C7A3C] underline decoration-[#C8A15A]/50 underline-offset-4 transition-colors hover:text-[#14201B]"
                  >
                    Simulate 100%
                  </button>
                  <span className="text-[#E8E0CF]">|</span>
                  <button
                    type="button"
                    onClick={handleResetDemo}
                    data-cursor="View"
                    className="text-[#5E6A63] transition-colors hover:text-[#14201B]"
                  >
                    Reset to 72%
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {DEMO_ITEMS.map((item) => {
                  const done = completed[item.id];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-pressed={done}
                      data-cursor="View"
                      className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-300 ${
                        done
                          ? "border-[#6FAE8E]/40 bg-[#F6F1E7]/90"
                          : "border-[#14201B]/12 bg-white hover:border-[#C8A15A]/55"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                            done
                              ? "border-[#6FAE8E] bg-[#6FAE8E] text-[#0D1210]"
                              : "border-[#14201B]/25 bg-transparent"
                          }`}
                        >
                          {done ? (
                            <svg
                              viewBox="0 0 16 16"
                              className="h-3.5 w-3.5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M3.5 8.5 6.5 11.5 12.5 5" />
                            </svg>
                          ) : null}
                        </span>
                        <div className="min-w-0">
                          <div className="text-[14.5px] font-medium text-[#14201B]">
                            {item.label}
                          </div>
                          <div className="mt-0.5 text-[12.5px] text-[#5E6A63]">
                            {item.id === "income" && sampleUploaded && done
                              ? "Sample uploaded: income_certificate_2026.pdf · Mapped"
                              : item.detail}
                          </div>
                        </div>
                      </div>

                      <span className="lp-numerals shrink-0 text-[16px] text-[#9C7A3C]">
                        +{item.weight}%
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Sample Document Upload Trigger */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed border-[#C8A15A]/55 bg-[#F6F1E7]/70 px-5 py-4">
                <div>
                  <div className="text-[13.5px] font-medium text-[#14201B]">
                    Try uploading the blocking document
                  </div>
                  <div className="text-[12px] text-[#5E6A63]">
                    Attaches a local demo file — no network request is made.
                  </div>
                </div>
                <MagneticButton
                  variant="ink-outline"
                  onClick={handleUploadSample}
                  cursorLabel="Explore"
                  className="!px-5 !py-2.5 !text-[12.5px]"
                >
                  <span>
                    {sampleUploaded
                      ? "Income Certificate Attached"
                      : "Upload Sample Document"}
                  </span>
                </MagneticButton>
              </div>
            </div>

            {/* Right 5 cols: Animated ReadinessRing + Smooth NextBestAction Swap */}
            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-[26px] border border-[#14201B]/10 bg-[#0D1210] p-7 text-[#EFE9DB] shadow-[0_28px_70px_-32px_rgba(13,18,16,0.55)] sm:p-8">
                <div className="flex flex-col items-center border-b border-[#EFE9DB]/10 pb-7 text-center">
                  <ReadinessRing
                    value={readiness}
                    size={156}
                    strokeWidth={4}
                    tone="dark"
                    label={isReady ? "Verified" : "Readiness"}
                  />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={isReady ? "ready" : "progress"}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{
                        duration: 0.45,
                        ease: MOTION_EASE.entranceBezier,
                      }}
                      className="mt-4"
                    >
                      {isReady ? (
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#E3C98A]/55 bg-[#C8A15A]/15 px-4 py-1.5 text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#E3C98A]">
                          <span>Application Ready</span>
                        </div>
                      ) : (
                        <p className="text-[13px] text-[#8FA096]">
                          {
                            DEMO_ITEMS.filter((i) => completed[i.id]).length
                          }{" "}
                          of {DEMO_ITEMS.length} requirements satisfied
                        </p>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Smoothly Cross-Fading NextBestAction Card */}
                <div className="mt-6 min-h-[146px]">
                  <AnimatePresence mode="wait">
                    {nextBlocking ? (
                      <motion.div
                        key={nextBlocking.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{
                          duration: 0.45,
                          ease: MOTION_EASE.entranceBezier,
                        }}
                        className="rounded-2xl border border-[#C8A15A]/30 bg-[#14201B] p-5"
                      >
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="lp-eyebrow text-[#E3C98A]">
                            Next Best Action
                          </span>
                          <span
                            style={{
                              color: nextBlocking.mandatory
                                ? "#C8553D"
                                : "#D9A441",
                            }}
                          >
                            {nextBlocking.mandatory ? "Blocking" : "Recommended"}
                          </span>
                        </div>
                        <div className="lp-serif mt-2 text-[23px] leading-snug text-[#EFE9DB]">
                          {nextBlocking.actionTitle}
                        </div>
                        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#8FA096]">
                          {nextBlocking.actionWhy}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="all-complete"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{
                          duration: 0.55,
                          ease: MOTION_EASE.entranceBezier,
                        }}
                        className="rounded-2xl border border-[#E3C98A]/50 bg-[#14201B] p-5"
                      >
                        <div className="lp-eyebrow text-[10px] text-[#E3C98A]">
                          Final Verification Passed
                        </div>
                        <div className="lp-serif mt-2 text-[24px] leading-snug text-[#EFE9DB]">
                          Ready for your submission.
                        </div>
                        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#8FA096]">
                          Zero missing mandatory documents and zero detected
                          conflicts. Proceed to the official portal on your own
                          terms.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
