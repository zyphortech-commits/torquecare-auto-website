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
        primary: {
          DEFAULT: "#111827", // Charcoal
          foreground: "#F8FAFC",
        },
        accent: {
          DEFAULT: "#F97316", // Orange
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#2563EB", // Blue
          foreground: "#FFFFFF",
        },
        background: "#F8FAFC",
        foreground: "#111827",
        text: "#111827",
        muted: "#6B7280",
      },
      maxWidth: {
        "1200": "1200px",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
