import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./clinic.config.ts",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: "#091522",
          DEFAULT: "#10243A",
          800: "#10243A",
          700: "#16314D",
          600: "#1D3D60",
        },
        royal: {
          DEFAULT: "#174A78",
          600: "#1D5C96",
          700: "#174A78",
          800: "#113A60",
        },
        gold: {
          light: "#E3CFA8",
          DEFAULT: "#C7A66A",
          dark: "#A38247",
        },
        ivory: {
          DEFAULT: "#F8F7F3",
          50: "#FAF9F6",
          100: "#F3F1EB",
        },
        tealAccent: {
          DEFAULT: "#DCEFEB",
          light: "#EEF8F5",
          dark: "#2A7A6E",
        },
        charcoal: {
          DEFAULT: "#293442",
          light: "#4B5563",
          muted: "#6B7280",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "Manrope", "system-ui", "sans-serif"],
        display: ["var(--font-serif)", "Playfair Display", "serif"],
      },
      boxShadow: {
        premium: "0 10px 30px -10px rgba(16, 36, 58, 0.08), 0 4px 6px -2px rgba(16, 36, 58, 0.03)",
        card: "0 4px 20px rgba(16, 36, 58, 0.06)",
        float: "0 20px 40px -15px rgba(16, 36, 58, 0.12)",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
      },
    },
  },
  plugins: [],
};

export default config;
