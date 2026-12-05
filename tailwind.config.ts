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
        sans: ["var(--font-outfit)", "var(--font-anek)", "var(--font-hind)", "sans-serif"],
        editorial: ["var(--font-cormorant)", "var(--font-galada)", "Georgia", "serif"],
        script: ["var(--font-dancing)", "var(--font-galada)", "cursive"],
        bangla: ["var(--font-anek)", "var(--font-hind)", "sans-serif"],
        "bangla-script": ["var(--font-galada)", "var(--font-anek)", "cursive"],
      },
      boxShadow: {
        glass: "0 10px 40px rgba(0, 0, 0, 0.055), inset 0 1px 0 rgba(255, 255, 255, 0.92)",
        "glass-lg": "0 28px 80px rgba(0, 0, 0, 0.085), inset 0 1px 0 rgba(255, 255, 255, 0.98)",
        obsidian: "0 24px 60px rgba(0, 0, 0, 0.36)",
      },
    },
  },
  plugins: [],
};
export default config;
