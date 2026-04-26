import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: process.env.NODE_ENV === "production" ? "/pinpoint-india/" : "/",
  plugins: [react()],
  optimizeDeps: {
    entries: ["index.html", "src/**/*.{js,jsx,ts,tsx}"],
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
    fs: { allow: ["."] },
  },
});
