import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

/**
 * Offline renderer development config for reconstructed Bingo Game v7.0.2 UI.
 * Lives inside dev/ so it resolves dev/node_modules and ESM cleanly while
 * leaving the original root package.json and dist-renderer/ untouched.
 */
export default defineConfig({
  root: __dirname,
  publicDir: path.resolve(ROOT, 'dist-renderer'),
  plugins: [react()],
  resolve: {
    alias: {
      '@src': path.resolve(ROOT, 'src'),
    },
    // Allow JSX files under ../src to resolve react/react-dom from dev/node_modules.
    modules: [path.resolve(__dirname, 'node_modules'), 'node_modules'],
  },
  server: {
    port: 5173,
    strictPort: false,
    fs: {
      allow: [ROOT],
    },
  },
  build: {
    outDir: path.resolve(ROOT, 'out/renderer-dev'),
    emptyOutDir: true,
  },
});
