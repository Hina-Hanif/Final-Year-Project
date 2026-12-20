"use client";

import { useEffect, useId, useRef, useState } from "react";

import { prefersReducedMotion } from "./motionTokens";

interface ReadinessRingProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  tone?: "dark" | "light";
  label?: string;
}

export function ReadinessRing({
  value,
  size = 112,
  strokeWidth = 3.5,
  tone = "dark",
  label = "Readiness",
}: ReadinessRingProps) {
  const gradId = useId();
  const [displayValue, setDisplayValue] = useState(value);
  const prevValueRef = useRef(value);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDisplayValue(value);
      prevValueRef.current = value;
      return;
    }

    const from = prevValueRef.current;
    const to = value;
    prevValueRef.current = value;

    if (from === to) return;

    const start = performance.now();
    const duration = 700;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      // expo.out easing
      const eased = elapsed === 1 ? 1 : 1 - Math.pow(2, -10 * elapsed);
      setDisplayValue(Math.round(from + (to - from) * eased));
      if (elapsed < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [value]);

  const clamped = Math.max(0, Math.min(100, value));
  const radius = (size - strokeWidth * 2 - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clamped / 100);

  const trackColor =
    tone === "dark" ? "rgba(239, 233, 219, 0.12)" : "rgba(20, 32, 27, 0.1)";
  const textColor = tone === "dark" ? "text-[#EFE9DB]" : "text-[#14201B]";
  const subColor = tone === "dark" ? "text-[#8FA096]" : "text-[#5E6A63]";

  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${label}: ${clamped} percent`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9C7A3C" />
            <stop offset="55%" stopColor="#C8A15A" />
            <stop offset="100%" stopColor="#E3C98A" />
          </linearGradient>
        </defs>

        {/* Subtle outer guide hairline */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius + 4}
          fill="none"
          stroke={
            tone === "dark"
              ? "rgba(200, 161, 90, 0.14)"
              : "rgba(156, 122, 60, 0.14)"
          }
          strokeWidth="0.75"
        />

        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />

        {/* Gold progress arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{
            transition:
              "stroke-dashoffset 850ms cubic-bezier(0.16, 1, 0.3, 1)",
            filter:
              clamped === 100
                ? "drop-shadow(0 0 8px rgba(200, 161, 90, 0.55))"
                : "drop-shadow(0 0 5px rgba(200, 161, 90, 0.25))",
          }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span
          className={`lp-numerals text-2xl font-light leading-none tracking-[-0.01em] ${textColor}`}
          style={{ fontSize: size * 0.27 }}
        >
          {displayValue}%
        </span>
        <span
          className={`mt-1 text-[9px] font-medium uppercase tracking-[0.18em] ${subColor}`}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
