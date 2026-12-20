"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";

import { ClosingCtaSection } from "./ClosingCtaSection";
import { ControlSection } from "./ControlSection";
import { CustomCursor } from "./CustomCursor";
import { EvidenceSection } from "./EvidenceSection";
import { HeroSection } from "./HeroSection";
import { IntroCurtain } from "./IntroCurtain";
import { LandingFooter } from "./LandingFooter";
import { LandingNavbar } from "./LandingNavbar";
import { LiveReadinessDemoSection } from "./LiveReadinessDemoSection";
import { ProblemSection } from "./ProblemSection";
import { SixAgentsSection } from "./SixAgentsSection";
import { SmoothScrollProvider } from "./SmoothScrollProvider";

const SignatureJourneySection = dynamic(
  () =>
    import("./SignatureJourneySection").then((m) => m.SignatureJourneySection),
  { ssr: true }
);

export function LandingPageExperience() {
  const [introReady, setIntroReady] = useState(false);

  const handleRevealStart = useCallback(() => {
    setIntroReady(true);
  }, []);

  return (
    <SmoothScrollProvider>
      <div className="lp-root relative min-h-screen overflow-x-clip">
        <CustomCursor />
        <IntroCurtain onRevealStart={handleRevealStart} />
        <LandingNavbar />

        <main>
          {/* 2. Hero (Ink + WebGL Aurora) */}
          <HeroSection introReady={introReady} />

          {/* 3. The Problem (Ivory) */}
          <ProblemSection />

          {/* 4. The Signature Journey (Ink, pinned, scroll-scrubbed) */}
          <SignatureJourneySection />

          {/* 5. Evidence, Not Guesses (Ivory, asymmetric) */}
          <EvidenceSection />

          {/* 6. The Six Agents (Deep Forest) */}
          <SixAgentsSection />

          {/* 7. Live Readiness Demo (Ivory) */}
          <LiveReadinessDemoSection />

          {/* 8. The Student Stays in Control (Ink) */}
          <ControlSection />

          {/* 9. Closing CTA (Ivory + Champagne Band) */}
          <ClosingCtaSection />
        </main>

        {/* 10. Footer (Ink) */}
        <LandingFooter />
      </div>
    </SmoothScrollProvider>
  );
}
