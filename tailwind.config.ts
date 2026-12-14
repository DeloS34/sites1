import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#080808",
        coal: "#0e0e0d",
        panel: "#141413",
        "panel-2": "#1a1a18",
        bone: "#f2efe6",
        muted: "#93938b",
        line: "rgba(242, 239, 230, 0.14)",
        red: "#c5322a",
        "red-deep": "#8f211c",
        silver: "#c9c5ba",
      },
      fontFamily: {
        display: ["var(--font-anton)", "Impact", "sans-serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument)", "Georgia", "serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        label: "0.18em",
        wide: "0.24em",
      },
      maxWidth: {
        frame: "1440px",
        editorial: "1180px",
      },
      screens: {
        "3xl": "1920px",
      },
      transitionTimingFunction: {
        silk: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(-50%,0,0)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translate3d(-50%,0,0)" },
          "100%": { transform: "translate3d(0,0,0)" },
        },
        "pulse-line": {
          "0%, 100%": { opacity: "0.25" },
          "50%": { opacity: "1" },
        },
        "scroll-dot": {
          "0%": { transform: "translateY(0)", opacity: "0¶»§q«^