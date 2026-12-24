import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Offline renderer development config for reconstructed Bingo Game v7.0.2 UI.
 * Note: Leaves the original root package.json and dist-renderer/ untouched.
 * Run via: cd dev && npm install && npm run dev
 */
export default defineConfig({
  root: path.resolve(__dirname, 'dev'),
  publicDir: path.resolve(__dirname, 'dist-renderer'),
  plugins: [react()],
  resolve: {
    alias: {
      '@src': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
  build: {
    outDir: path.resolve(__dirname, 'out/renderer-dev'),
    emptyOutDir: true,
  },
});
