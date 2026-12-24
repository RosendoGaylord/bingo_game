import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

/**
 * Production Electron renderer build config.
 * Uses base: './' so all assets resolve under Electron file:// URLs inside app.asar.
 * Copies recovered CSS, fonts, and images from dist-renderer/ via publicDir.
 */
export default defineConfig({
  root: path.resolve(ROOT, 'src/renderer'),
  base: './',
  publicDir: path.resolve(ROOT, 'dist-renderer'),
  plugins: [react()],
  resolve: {
    alias: {
      react: path.resolve(__dirname, 'node_modules/react'),
      'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
    },
    modules: [path.resolve(__dirname, 'node_modules'), 'node_modules'],
  },
  build: {
    outDir: path.resolve(ROOT, 'out/renderer-prod'),
    emptyOutDir: true,
  },
});
