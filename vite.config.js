import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves this repository beneath /<repository-name>/.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? "/THRILOK-AI-LEARNING-LAB/" : "/",
});
