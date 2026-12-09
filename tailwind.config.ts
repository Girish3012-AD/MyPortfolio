import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark mode colors (default)
        bg: "#0A0A0A",
        card: "#161616",
        border: "#262626",
        fg: "#F5F5F5",
        muted: "#A1A1AA",
        cta: "#FFFFFF",
        ctafg: "#0A0A0A",
        // Light mode colors (activated when data-theme="light")
        lightBg: "#F8F9FA",
        lightCard: "#FFFFFF",
        lightBorder: "#E2E8F0",
        lightFg: "#1E293B",
        lightMuted: "#64748B",
      },
      fontFamily: {
        serif: ["Instrument Serif", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;