import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import tailwindcss from "@tailwindcss/vite";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  // O chunk do Three.js (fundo 3D) passa de 500 kB sem compressao, mas so e baixado sob demanda
  // (import dinamico em TechBackdrop), entao o aviso de tamanho nao se aplica a ele.
  build: { chunkSizeWarningLimit: 600 },
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    css: false,
  },
});
