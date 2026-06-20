import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0F1F38",
          ink: "#0A1626",
          soft: "#1C3358",
        },
        cream: {
          DEFAULT: "#F7F3EA",
          dark: "#EDE6D6",
        },
        gold: {
          DEFAULT: "#B08D3E",
          light: "#D4B86A",
        },
        slate: {
          ash: "#5C6B7A",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "1280px",
      },
      letterSpacing: {
        widest2: "0.2em",
      },
    },
  },
  plugins: [],
};
export default config;
