"use client";

import { useEffect, useRef, useState } from "react";

import { prefersReducedMotion } from "./motionTokens";

const VERTEX_SHADER = `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  // Subtle mouse-reactive displacement
  vec2 mouseOffset = (uMouse - 0.5) * vec2(aspect, 1.0);
  float mouseDist = length(p - mouseOffset);
  vec2 warp = (p - mouseOffset) * exp(-mouseDist * 2.2) * 0.08;
  p += warp;

  float t = uTime * 0.045;
  float n1 = fbm(p * 1.45 + vec2(t, -t * 0.6));
  float n2 = fbm(p * 2.1 - vec2(t * 0.7, t * 0.45) + n1 * 0.9);

  // Palette: Ink (#0D1210), Deep Forest (#14201B), Moss (#24362F), Champagne Gold (#C8A15A)
  vec3 ink = vec3(0.051, 0.071, 0.063);
  vec3 forest = vec3(0.078, 0.125, 0.106);
  vec3 moss = vec3(0.141, 0.212, 0.184);
  vec3 gold = vec3(0.784, 0.631, 0.353);

  float forestMix = smoothstep(0.22, 0.82, n1);
  float mossMix = smoothstep(0.45, 0.88, n2) * 0.55;

  vec3 col = mix(ink, forest, forestMix);
  col = mix(col, moss, mossMix);

  // Delicate champagne gold light veins
  float ridge = 1.0 - abs(n2 * 2.0 - 1.0);
  float vein = pow(clamp(ridge, 0.0, 1.0), 7.0) * smoothstep(0.35, 0.9, n1);
  float mouseGlow = exp(-mouseDist * 2.6) * 0.09;

  col += gold * (vein * 0.24 + mouseGlow);

  // Soft cinematic edge vignette
  float vignette = smoothstep(1.35, 0.25, length(p * 0.85));
  col = mix(ink, col, vignette);

  gl_FragColor = vec4(col, 1.0);
}
`;

export function WebGLAurora() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduced = prefersReducedMotion();
    const isNarrow = window.innerWidth < 768;
    const lowCores =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 2;

    if (reduced || isNarrow || lowCores) {
      setUseFallback(true);
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let isVisible = true;
    let cleanupFns: Array<() => void> = [];

    async function initWebGL() {
      const container = containerRef.current;
      if (!container) return;

      try {
        const { Renderer, Program, Mesh, Triangle } = await import("ogl");
        if (cancelled || !containerRef.current) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const renderer = new Renderer({
          dpr,
          alpha: false,
          antialias: false,
          powerPreference: "low-power",
        });

        const gl = renderer.gl;
        gl.canvas.style.width = "100%";
        gl.canvas.style.height = "100%";
        gl.canvas.style.display = "block";
        container.appendChild(gl.canvas);

        const mouse = { x: 0.55, y: 0.45, tx: 0.55, ty: 0.45 };

        const program = new Program(gl, {
          vertex: VERTEX_SHADER,
          fragment: FRAGMENT_SHADER,
          uniforms: {
            uTime: { value: 0 },
            uResolution: { value: [container.clientWidth, container.clientHeight] },
            uMouse: { value: [mouse.x, mouse.y] },
          },
        });

        const geometry = new Triangle(gl);
        const mesh = new Mesh(gl, { geometry, program });

        const resize = () => {
          if (!containerRef.current) return;
          const w = containerRef.current.clientWidth;
          const h = containerRef.current.clientHeight;
          renderer.setSize(w, h);
          program.uniforms.uResolution.value = [w, h];
        };

        resize();
        window.addEventListener("resize", resize, { passive: true });

        const handleMouseMove = (e: MouseEvent) => {
          mouse.tx = e.clientX / window.innerWidth;
          mouse.ty = 1.0 - e.clientY / window.innerHeight;
        };
        window.addEventListener("mousemove", handleMouseMove, { passive: true });

        const observer = new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
          },
          { threshold: 0.02 }
        );
        observer.observe(container);

        const start = performance.now();
        const renderLoop = (now: number) => {
          rafId = window.requestAnimationFrame(renderLoop);
          if (!isVisible) return;
          mouse.x += (mouse.tx - mouse.x) * 0.04;
          mouse.y += (mouse.ty - mouse.y) * 0.04;
          program.uniforms.uTime.value = (now - start) * 0.001;
          program.uniforms.uMouse.value = [mouse.x, mouse.y];
          renderer.render({ scene: mesh });
        };

        rafId = window.requestAnimationFrame(renderLoop);

        cleanupFns = [
          () => window.cancelAnimationFrame(rafId),
          () => window.removeEventListener("resize", resize),
          () => window.removeEventListener("mousemove", handleMouseMove),
          () => observer.disconnect(),
          () => {
            if (gl.canvas.parentNode === container) {
              container.removeChild(gl.canvas);
            }
            const ext = gl.getExtension("WEBGL_lose_context");
            ext?.loseContext();
          },
        ];
      } catch {
        if (!cancelled) setUseFallback(true);
      }
    }

    initWebGL();

    return () => {
      cancelled = true;
      cleanupFns.forEach((fn) => fn());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{
        background:
          useFallback
            ? "radial-gradient(ellipse 80% 65% at 72% 38%, rgba(20, 32, 27, 0.95) 0%, rgba(13, 18, 16, 1) 68%), radial-gradient(circle at 78% 26%, rgba(200, 161, 90, 0.14) 0%, transparent 45%)"
            : "#0D1210",
      }}
    />
  );
}
