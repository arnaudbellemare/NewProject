/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        display: ["Lora", "Georgia", "serif"],
      },
      colors: {
        ink: "#0f172a",
        inkMuted: "#475569",
        inkSubtle: "#64748b",
        surface: "#f8fafc",
        surfaceElevated: "#ffffff",
        accent: "#0d9488",
        accentHover: "#0f766e",
        border: "#e2e8f0",
        borderStrong: "#cbd5e1",
        borderSubtle: "#f1f5f9",
        waabi: {
          black: "#000000",
          charcoal: "#0a0a0a",
          dark: "#111111",
          muted: "rgba(255,255,255,0.6)",
          border: "rgba(255,255,255,0.12)",
        },
        tag: "#f5f1eb",
        btnSecondary: "#f1f1f1",
        btnSecondaryHover: "#e8e8e8",
      },
      boxShadow: {
        soft: "0 2px 8px -2px rgba(15, 23, 42, 0.06), 0 4px 16px -4px rgba(15, 23, 42, 0.04)",
        card: "0 1px 3px rgba(15, 23, 42, 0.04)",
        cardHover: "0 4px 12px -2px rgba(15, 23, 42, 0.08), 0 8px 24px -4px rgba(15, 23, 42, 0.06)",
      },
    },
  },
  plugins: [],
};
