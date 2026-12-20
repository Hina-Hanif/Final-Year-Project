/**
 * Global motion tokens for the ScholarshipPilot AI landing experience.
 * Defined once and reused across GSAP, Framer Motion, and Lenis.
 */

export const MOTION_EASE = {
  entranceGsap: "expo.out",
  transitionGsap: "power3.inOut",
  entranceBezier: [0.16, 1, 0.3, 1] as const,
  transitionBezier: [0.65, 0, 0.35, 1] as const,
};

export const MOTION_DURATION = {
  micro: 0.6,
  standard: 1.0,
  hero: 1.4,
};

export const LENIS_CONFIG = {
  duration: 1.2,
  easing: (t: number): number => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
};

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
