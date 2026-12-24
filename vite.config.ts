import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Copies static assets into dist/ so the standalone site runs identically
      // on AI Studio preview/build, GitHub Pages branch root, or GitHub Actions.
      {
        name: 'copy-static-site-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const rootDir = import.meta.dirname;
          const distDir = path.resolve(rootDir, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }
          const srcAssets = path.resolve(rootDir, 'src/assets');
          if (fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, path.resolve(distDir, 'src/assets'), {recursive: true, force: true});
          }
          const rootImages = path.resolve(rootDir, 'images');
          if (fs.existsSync(rootImages)) {
            fs.cpSync(rootImages, path.resolve(distDir, 'images'), {recursive: true, force: true});
          }
          for (const file of ['app.js', 'styles.css', '.nojekyll']) {
            const srcFile = path.resolve(rootDir, file);
            if (fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, path.resolve(distDir, file));
            }
          }
        },
      },
    ],
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
