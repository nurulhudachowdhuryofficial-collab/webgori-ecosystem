import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#050505",
        royal: "#1877F2",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "var(--font-hind)", "sans-serif"],
        bangla: ["var(--font-hind)", "var(--font-jakarta)", "sans-serif"],
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
        "glass-lg": "0 20px 60px rgba(0, 0, 0, 0.09), inset 0 1px 0 rgba(255, 255, 255, 0.95)",
        obsidian: "0 20px 50px rgba(0, 0, 0, 0.32)",
      },
    },
  },
  plugins: [],
};
export default config;
