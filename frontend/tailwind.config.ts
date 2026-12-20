import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Segoe UI Variable Text"',
          '"Segoe UI Variable"',
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "system-ui",
          "sans-serif",
        ],
        display: [
          '"Segoe UI Variable Display"',
          '"Segoe UI Variable"',
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "system-ui",
          "sans-serif",
        ],
        serif: ['"Georgia"', '"Cambria"', '"Times New Roman"', "serif"],
        mono: [
          '"Cascadia Code"',
          '"JetBrains Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      colors: {
        obsidian: {
          950: "#0B0F0E",
          900: "#111715",
          800: "#1A2320",
          700: "#26332E",
          600: "#374640",
        },
        ivory: {
          50: "#FAF8F4",
          100: "#F3EFE7",
          200: "#E6E0D4",
          300: "#D5CEBF",
        },
        ink: {
          950: "#111614",
          800: "#222A27",
          700: "#343E3A",
          500: "#5B6762",
          400: "#7E8A84",
        },
        jade: {
          50: "#ECF7F1",
          100: "#D2EDE0",
          200: "#A7DBC3",
          400: "#38A87E",
          500: "#1E8E68",
          600: "#157455",
          700: "#0F5B43",
          900: "#0A3B2C",
        },
        champagne: {
          50: "#FBF7EE",
          100: "#F4E9D2",
          200: "#E8D3A8",
          300: "#D8B97D",
          500: "#B8924C",
          700: "#846226",
        },
      },
      boxShadow: {
        subtle: "0 1px 2px rgba(11, 15, 14, 0.04)",
        card: "0 1px 3px rgba(11, 15, 14, 0.04), 0 8px 24px -12px rgba(11, 15, 14, 0.08)",
        "card-hover":
          "0 4px 12px rgba(11, 15, 14, 0.06), 0 18px 36px -16px rgba(11, 15, 14, 0.14)",
        obsidian:
          "0 24px 48px -24px rgba(11, 15, 14, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.22, 1, 0.36, 1)",
        "spring-soft": "cubic-bezier(0.34, 1.36, 0.64, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "field-error": {
          "0%": { opacity: "0", transform: "translateY(-4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "signal-flow": {
          "0%": { strokeDashoffset: "120" },
          "100%": { strokeDashoffset: "0" },
        },
        "orbit-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.06)" },
        },
        "check-draw": {
          "0%": { strokeDashoffset: "30" },
          "100%": { strokeDashoffset: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 460ms cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 320ms ease-out both",
        "field-error": "field-error 220ms cubic-bezier(0.22, 1, 0.36, 1) both",
        shimmer: "shimmer 2.2s ease-in-out infinite",
        "signal-flow": "signal-flow 3.6s linear infinite",
        "orbit-slow": "orbit-slow 24s linear infinite",
        "pulse-soft": "pulse-soft 3.4s ease-in-out infinite",
        "check-draw": "check-draw 420ms cubic-bezier(0.22, 1, 0.36, 1) 120ms both",
      },
    },
  },
  plugins: [],
};

export default config;
