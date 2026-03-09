/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "Georgia", "serif"],
        mono: ["Inconsolata", "JetBrains Mono", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tighter: "-0.03em",
        tight: "-0.02em",
      },
      colors: {
        bg: "#0a0a0a",
        bgElevated: "#111111",
        bgCard: "#161616",
        ink: "#fafafa",
        inkMuted: "rgba(255,255,255,0.6)",
        inkSubtle: "rgba(255,255,255,0.4)",
        accent: "#34d399",
        accentHover: "#6ee7b7",
        border: "rgba(255,255,255,0.08)",
        borderStrong: "rgba(255,255,255,0.15)",
        featureGreen: "#34d399",
        featureOrange: "#fb923c",
        featurePink: "#f472b6",
        featureYellow: "#facc15",
      },
      boxShadow: {
        glow: "0 0 20px rgba(52, 211, 153, 0.15)",
        card: "0 1px 3px rgba(0,0,0,0.3)",
        cardHover: "0 8px 24px rgba(0,0,0,0.4)",
      },
    },
  },
  plugins: [],
};
