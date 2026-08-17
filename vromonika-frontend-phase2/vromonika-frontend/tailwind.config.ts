import type { Config } from "tailwindcss";

// Color system — see docs/design-system.md for the purpose-based usage rules
// (green = nature/success/primary, orange = CTA/planning, yellow = ratings/
// memories, purple/lavender = social/messages/journal, red = destructive only).
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#EBF5F0",
          100: "#D2E8DC",
          200: "#A5D1B9",
          300: "#78BA97",
          400: "#3F9A74",
          500: "#176B4D", // brand primary
          600: "#135C42",
          700: "#0F4A35",
          800: "#0B3828",
          900: "#08281D",
        },
        amber: {
          50: "#FFF8EB",
          100: "#FEEDC7",
          200: "#FDDD94",
          300: "#FCC85A",
          400: "#FAB52F",
          500: "#F59E0B", // brand secondary
          600: "#D9840A",
          700: "#B36607",
          800: "#8C5006",
          900: "#6B3D05",
        },
        sunglow: {
          50: "#FFFBEE",
          100: "#FEF3CE",
          200: "#FDE79D",
          300: "#FBD86C",
          400: "#F9CE58",
          500: "#F8C84A", // accent: ratings, favorites, memories
          600: "#E0A81F",
          700: "#B5850F",
          800: "#8A650C",
          900: "#654A0A",
        },
        lavender: {
          50: "#FBF9FE",
          100: "#F3EDFC",
          200: "#E9DDFB", // soft secondary accent
          300: "#D8C3F7",
          400: "#C1A2F0",
          500: "#A67EE8",
        },
        plum: {
          400: "#9257EA",
          500: "#7C3AED", // purple accent: social, friends, messages, journal
          600: "#6B2BD6",
          700: "#5921AD",
        },
        sand: {
          25: "#FBFCFA",
          50: "#F8FAF6", // page background
          100: "#F1F5EC",
          200: "#E5EBDD",
        },
      },
      fontFamily: {
        display: ["var(--font-baloo)", "system-ui", "sans-serif"],
        body: ["var(--font-hind)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      boxShadow: {
        soft: "0 2px 10px -2px rgba(23, 107, 77, 0.08), 0 8px 24px -8px rgba(23, 107, 77, 0.10)",
        card: "0 1px 2px rgba(15, 23, 20, 0.04), 0 6px 20px -6px rgba(15, 23, 20, 0.08)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pop": {
          "0%": { transform: "scale(1)" },
          "40%": { transform: "scale(1.18)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.4s ease-out both",
        "pop": "pop 0.3s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
