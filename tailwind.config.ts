import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#fff7f8",
          100: "#fdecef",
          200: "#f9d2d9",
          300: "#f2aebe",
          400: "#e77c99",
          500: "#d94f78",
          600: "#bd315f"
        },
        champagne: "#f7ead8",
        pearl: "#fffaf5",
        gold: "#c89a3c",
        cocoa: "#4f352c"
      },
      boxShadow: {
        glow: "0 24px 70px rgba(216, 118, 145, 0.22)",
        gold: "0 16px 40px rgba(200, 154, 60, 0.18)"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-body)", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
