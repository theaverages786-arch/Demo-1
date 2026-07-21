import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Brand palette — swap the CSS variables in globals.css when
        // the client provides final brand colors; component code never
        // needs to change.
        primary: {
          DEFAULT: "rgb(var(--color-primary) / <alpha-value>)",
          dark: "rgb(var(--color-primary-dark) / <alpha-value>)",
          light: "rgb(var(--color-primary-light) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "rgb(var(--color-secondary) / <alpha-value>)",
          light: "rgb(var(--color-secondary-light) / <alpha-value>)",
          dark: "rgb(var(--color-secondary-dark) / <alpha-value>)",
        },
        surface: {
          DEFAULT: "rgb(var(--color-dark) / <alpha-value>)",
          light: "rgb(var(--color-slate-700) / <alpha-value>)",
        },
        canvas: {
          DEFAULT: "rgb(var(--color-gray-50) / <alpha-value>)",
          soft: "rgb(var(--color-gray-100) / <alpha-value>)",
        },
        border: "rgb(var(--color-border) / <alpha-value>)",
        muted: {
          DEFAULT: "rgb(var(--color-text-secondary) / <alpha-value>)",
          dark: "rgb(var(--color-text-muted-dark) / <alpha-value>)",
        },
        star: "rgb(var(--color-star) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "var(--shadow-card)",
      },
      maxWidth: {
        container: "1200px",
      },
      backgroundImage: {
        "hero-pattern":
          "radial-gradient(circle at 20% 20%, rgb(var(--color-primary) / 0.25), transparent 40%), radial-gradient(circle at 80% 0%, rgb(var(--color-secondary) / 0.15), transparent 35%), linear-gradient(180deg, rgb(var(--color-dark)) 0%, rgb(var(--color-dark)) 100%)",
        "grid-pattern":
          "linear-gradient(rgb(255 255 255 / 0.04) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      keyframes: {
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "slide-up": "slide-up 0.3s ease-out",
      },
    },
  },
  plugins: [],
};
export default config;
