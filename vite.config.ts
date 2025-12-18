import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom", "react-router-dom"],
          ui: ["@radix-ui/react-slot", "clsx", "tailwind-merge", "class-variance-authority"],
          charts: ["recharts"],
          motion: ["framer-motion"],
          table: ["@tanstack/react-table"],
        },
      },
    },
  },
})
