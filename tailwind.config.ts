import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0B1220",
        surface: "#111A2C",
        surface2: "#161F35",
        brand: {
          blue: "#2563EB",
          blueLight: "#3B82F6",
          whatsapp: "#25D366",
        },
        muted: "#E5E7EB",
        line: "#1E2A44",
      },
      fontFamily: {
        display: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-poppins)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(37, 99, 235, 0.35)",
        card: "0 8px 30px rgba(0,0,0,0.35)",
        glow: "0 0 60px rgba(37,99,235,0.25)",
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(37,99,235,0.20), transparent 70%)",
        "orbit-fade":
          "radial-gradient(circle at 50% 50%, rgba(37,99,235,0.12), transparent 60%)",
      },
      keyframes: {
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.8" },
          "70%": { transform: "scale(1.6)", opacity: "0" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        orbit: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        orbitReverse: {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        pulseRing: "pulseRing 2.2s cubic-bezier(0.4,0,0.6,1) infinite",
        orbit: "orbit 22s linear infinite",
        orbitReverse: "orbitReverse 30s linear infinite",
        float: "float 4s ease-in-out infinite",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
export default config;
