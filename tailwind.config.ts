import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        page: "var(--gb-page)",
        surface: "var(--gb-surface)",
        ink: "var(--gb-ink)",
        muted: "var(--gb-muted)",
        faint: "var(--gb-faint)",
        line: "var(--gb-line)",
        accent: "var(--gb-accent)",
        "accent-soft": "var(--gb-accent-soft)",
      },
    },
  },
  plugins: [],
} satisfies Config;
