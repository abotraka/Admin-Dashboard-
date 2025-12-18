import type { Config } from "tailwindcss";

/**
 * Tailwind v4 config.
 * - We use `darkMode: ["class"]` so the UI can toggle light/dark explicitly.
 * - `content` includes all TS/TSX files (plus index.html) for class scanning.
 */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        "2xl": "1rem",
      },
      boxShadow: {
        soft: "0 1px 0 rgba(0,0,0,0.03), 0 12px 24px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
} satisfies Config;


