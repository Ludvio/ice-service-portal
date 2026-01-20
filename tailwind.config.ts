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
        industry: {
          primary: "#0B0B0C",
          secondary: "#1A1A1B",
          accent: "#FF5733",
          gold: "#B8860B",
          steel: "#4A4A4B",
        },
      },
      fontFamily: {
        inter: ["var(--font-inter)", "Inter", "sans-serif"],
        sora: ["var(--font-sora)", "Sora", "sans-serif"],
        outfit: ["var(--font-outfit)", "Outfit", "sans-serif"],
        mono: ["var(--font-mono)", "Roboto Mono", "monospace"],
      },
      borderRadius: {
        'none': '0px',
        'sm': '2px',
        'md': '4px',
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
      }
    },
  },
  plugins: [],
};
export default config;
