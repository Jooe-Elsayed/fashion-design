import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0A0A0A",
        gold: {
          DEFAULT: "#D4AF37",
          soft: "#E6C766",
          deep: "#A8871F",
        },
        silk: "#FAFAFA",
        slate: {
          DEFAULT: "#1C1C1E",
          light: "#2A2A2D",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxe: "0.28em",
      },
      backgroundImage: {
        "gold-sheen":
          "linear-gradient(135deg, #A8871F 0%, #D4AF37 40%, #F3DE8F 55%, #D4AF37 70%, #A8871F 100%)",
        "obsidian-glow":
          "radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.14), transparent 60%)",
      },
      boxShadow: {
        float: "0 30px 80px -20px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.05)",
        gold: "0 0 40px -8px rgba(212,175,55,0.45)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translate3d(0,0,0) rotate(var(--r, 0deg))" },
          "50%": { transform: "translate3d(0,-14px,0) rotate(calc(var(--r, 0deg) + 0.6deg))" },
        },
        sheen: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "scroll-cue": {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "50%": { transform: "scaleY(1)", transformOrigin: "top" },
          "51%": { transform: "scaleY(1)", transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
        "ken-burns": {
          "0%": { transform: "scale(1) translate3d(0,0,0)" },
          "100%": { transform: "scale(1.12) translate3d(-2%,-1%,0)" },
        },
      },
      animation: {
        "ken-burns": "ken-burns 18s ease-in-out infinite alternate",
        float: "float 7s ease-in-out infinite",
        sheen: "sheen 6s linear infinite",
        "scroll-cue": "scroll-cue 2.4s cubic-bezier(.7,0,.3,1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
