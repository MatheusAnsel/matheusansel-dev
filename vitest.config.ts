import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react-swc';
import path from 'node:path';

// Testes com Vitest (que usa o Vite por baixo so para rodar os testes; o site e gerado pelo Next.js).
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  test: {
    environment: 'jsdom',
    // ?perf=full: o jsdom nao tem WebGL, e sem isso o site entraria no modo leve em todos os testes.
    environmentOptions: { jsdom: { url: 'http://localhost/?perf=full' } },
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
});
