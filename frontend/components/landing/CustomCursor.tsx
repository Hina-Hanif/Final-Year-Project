"use client";

import { useEffect, useRef, useState } from "react";

import { prefersReducedMotion } from "./motionTokens";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string>("");
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const mq = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    const updateEnabled = () => setEnabled(mq.matches);
    updateEnabled();
    mq.addEventListener("change", updateEnabled);
    return () => mq.removeEventListener("change", updateEnabled);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("lp-custom-cursor-active");

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }

      const target = (e.target as HTMLElement | null)?.closest(
        "[data-cursor], a, button"
      ) as HTMLElement | null;

      if (target) {
        const customLabel = target.getAttribute("data-cursor");
        setLabel(customLabel ?? "");
        setExpanded(true);
      } else {
        setLabel("");
        setExpanded(false);
      }
    };

    const handleLeave = () => {
      setVisible(false);
    };

    const loop = () => {
      ringX += (targetX - ringX) * 0.15;
      ringY += (targetY - ringY) * 0.15;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    rafId = window.requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove("lp-custom-cursor-active");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[95] hidden lg:block"
      style={{ mixBlendMode: "difference" }}
    >
      {/* Trailing lerped ring */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -ml-5 -mt-5 flex items-center justify-center rounded-full border border-[#E3C98A] transition-[width,height,margin,opacity,background-color] duration-300"
        style={{
          width: expanded ? (label ? 76 : 48) : 34,
          height: expanded ? (label ? 76 : 48) : 34,
          marginLeft: expanded ? (label ? -38 : -24) : -17,
          marginTop: expanded ? (label ? -38 : -24) : -17,
          opacity: visible ? 1 : 0,
          backgroundColor: "transparent",
          transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {label ? (
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#EFE9DB]">
            {label}
          </span>
        ) : null}
      </div>

      {/* Crisp gold center dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#E3C98A] transition-opacity duration-200"
        style={{ opacity: visible && !label ? 1 : 0 }}
      />
    </div>
  );
}
