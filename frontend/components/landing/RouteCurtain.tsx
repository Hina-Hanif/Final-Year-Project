"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { MOTION_DURATION, MOTION_EASE } from "./motionTokens";

export function RouteCurtainProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const previousPath = useRef<string>(pathname);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      setTransitioning(true);
      const timer = window.setTimeout(() => {
        setTransitioning(false);
      }, 650);
      return () => window.clearTimeout(timer);
    }
  }, [pathname]);

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          initial={{ opacity: 0.92 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: MOTION_DURATION.micro,
            ease: MOTION_EASE.entranceBezier,
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      {/* Soft ink curtain wipe on route navigation */}
      <AnimatePresence>
        {transitioning ? (
          <motion.div
            key="route-curtain"
            aria-hidden="true"
            initial={{ y: "0%", opacity: 1 }}
            animate={{ y: "-100%", opacity: 0.96 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.65,
              ease: MOTION_EASE.transitionBezier,
            }}
            className="pointer-events-none fixed inset-0 z-[90] bg-[#0D1210]"
          >
            <div className="absolute inset-x-0 bottom-0 h-px bg-[#C8A15A]/45" />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
