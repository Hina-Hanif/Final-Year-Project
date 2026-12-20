"use client";

import gsap from "gsap";
import Link from "next/link";
import {
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";

import { prefersReducedMotion } from "./motionTokens";

type MagneticVariant = "gold-outline" | "gold-solid" | "ink-outline";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: MagneticVariant;
  cursorLabel?: string;
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
}

const VARIANT_STYLES: Record<
  MagneticVariant,
  { base: string; fill: string; hoverText: string }
> = {
  "gold-outline": {
    base: "border border-[#C8A15A]/75 text-[#EFE9DB] bg-transparent",
    fill: "bg-[#C8A15A]",
    hoverText: "group-hover:text-[#0D1210]",
  },
  "gold-solid": {
    base: "border border-[#C8A15A] bg-[#C8A15A] text-[#0D1210]",
    fill: "bg-[#E3C98A]",
    hoverText: "group-hover:text-[#0D1210]",
  },
  "ink-outline": {
    base: "border border-[#14201B]/30 bg-transparent text-[#14201B]",
    fill: "bg-[#14201B]",
    hoverText: "group-hover:text-[#F6F1E7]",
  },
};

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "gold-outline",
  cursorLabel = "Explore",
  className = "",
  type = "button",
  ariaLabel,
}: MagneticButtonProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);
  const fillRef = useRef<HTMLSpanElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const style = VARIANT_STYLES[variant];

  function handleMouseEnter(e: ReactMouseEvent<HTMLDivElement>) {
    setHovered(true);
    if (prefersReducedMotion() || !wrapperRef.current || !fillRef.current) {
      return;
    }
    const rect = wrapperRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const fromX = relX < 0.35 ? "-105%" : relX > 0.65 ? "105%" : "0%";
    const fromY =
      fromX === "0%" ? (relY < 0.5 ? "-105%" : "105%") : "0%";

    gsap.fromTo(
      fillRef.current,
      { x: fromX, y: fromY, opacity: 1 },
      {
        x: "0%",
        y: "0%",
        duration: 0.6,
        ease: "expo.out",
      }
    );
  }

  function handleMouseMove(e: ReactMouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion() || !wrapperRef.current || !textRef.current) {
      return;
    }
    const rect = wrapperRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const distance = Math.hypot(dx, dy);
    const radius = Math.max(80, rect.width * 0.75);

    if (distance <= radius) {
      const pull = (1 - distance / radius) * 12;
      const nx = (dx / (distance || 1)) * pull;
      const ny = (dy / (distance || 1)) * pull;

      gsap.to(wrapperRef.current, {
        x: nx,
        y: ny,
        duration: 0.35,
        ease: "power3.out",
      });
      gsap.to(textRef.current, {
        x: -nx * 0.32,
        y: -ny * 0.32,
        duration: 0.35,
        ease: "power3.out",
      });
    }
  }

  function handleMouseLeave(e: ReactMouseEvent<HTMLDivElement>) {
    setHovered(false);
    if (prefersReducedMotion() || !wrapperRef.current || !textRef.current) {
      return;
    }

    const rect = wrapperRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const exitX = relX < 0.5 ? "-105%" : "105%";

    gsap.to(wrapperRef.current, {
      x: 0,
      y: 0,
      duration: 0.85,
      ease: "elastic.out(1, 0.45)",
    });
    gsap.to(textRef.current, {
      x: 0,
      y: 0,
      duration: 0.75,
      ease: "elastic.out(1, 0.45)",
    });
    if (fillRef.current) {
      gsap.to(fillRef.current, {
        x: exitX,
        y: "0%",
        duration: 0.5,
        ease: "expo.out",
      });
    }
  }

  const innerContent = (
    <>
      <span
        ref={fillRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full ${style.fill}`}
        style={{
          transform: hovered ? undefined : "translate3d(-105%, 0, 0)",
        }}
      />
      <span
        ref={textRef}
        className={`relative z-10 inline-flex items-center gap-2.5 transition-colors duration-300 ${style.hoverText}`}
      >
        {children}
      </span>
    </>
  );

  const sharedClasses = `group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3.5 text-[14px] font-medium tracking-[0.02em] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A15A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1210] ${style.base} ${className}`;

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block will-change-transform"
    >
      {href ? (
        href.startsWith("#") ? (
          <a
            href={href}
            aria-label={ariaLabel}
            data-cursor={cursorLabel}
            className={sharedClasses}
          >
            {innerContent}
          </a>
        ) : (
          <Link
            href={href}
            aria-label={ariaLabel}
            data-cursor={cursorLabel}
            className={sharedClasses}
          >
            {innerContent}
          </Link>
        )
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          data-cursor={cursorLabel}
          className={sharedClasses}
        >
          {innerContent}
        </button>
      )}
    </div>
  );
}
