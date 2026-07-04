import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// IMPORTANT: this must match your GitHub repository name
export default defineConfig({
  plugins: [react()],

  // This is REQUIRED for GitHub Pages
  base: "/Kemet-Tech-9/",
});