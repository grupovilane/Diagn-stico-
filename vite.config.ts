import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";
import path from "node:path";

export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: "./",
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  server: { port: 5173 },
  build: {
    // Embute fontes e imagens pequenas no HTML final, para abrir por duplo clique
    assetsInlineLimit: 100_000_000,
    cssCodeSplit: false,
  },
});
