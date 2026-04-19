import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#f5f1ea",
        paper: "#ffffff",
        ink: "#1a1410",
        "ink-2": "#58493a",
        "ink-3": "#9b8b78",
        "ink-4": "#c9bba8",
        rose: "#d4a5a0",
        "rose-soft": "#f0dedb",
        sage: "#a8b5a2",
        "sage-soft": "#dfe5da",
        mustard: "#d4b871",
        "mustard-soft": "#f1e4c2",
        lavender: "#c9b7d4",
        "lavender-soft": "#ebe3f0",
        stamp: "#b8564a",
        "ink-deep": "#2a1f15",
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-serif-tc)", "serif"],
        serif: ["var(--font-serif-tc)", "serif"],
        sans: ["var(--font-sans-tc)", "sans-serif"],
      },
      letterSpacing: {
        kai: "0.08em",
        zhang: "0.4em",
      },
      maxWidth: {
        prose1: "820px",
        prose2: "1000px",
        prose3: "960px",
        prose4: "720px",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slowSpin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.35s ease-out both",
        slowSpin: "slowSpin 40s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
