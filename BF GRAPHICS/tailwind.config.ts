import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#f7fbff",
        foreground: "#0f172a",
        panel: "#ffffff",
        muted: "#5f6f86",
        blueframe: {
          DEFAULT: "#4db2ff",
          deep: "#123d75",
          glow: "#8fe2ff",
          purple: "#8d86ff",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(77, 178, 255, 0.18), 0 24px 80px rgba(77, 178, 255, 0.2)",
        card: "0 24px 60px rgba(125, 153, 188, 0.22)",
      },
      backgroundImage: {
        grid:
          "linear-gradient(rgba(77,178,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(77,178,255,0.08) 1px, transparent 1px)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(0, 174, 239, 0.18)" },
          "50%": { boxShadow: "0 0 32px 8px rgba(0, 174, 239, 0.3)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        pulseGlow: "pulseGlow 3.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
