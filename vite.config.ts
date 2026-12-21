import { cpSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const rootDir = dirname(fileURLToPath(import.meta.url));

function copyStaticImagesPlugin(): Plugin {
  return {
    name: 'copy-static-images',
    closeBundle() {
      const srcImages = resolve(rootDir, 'src/assets/images');
      const destImages = resolve(rootDir, 'dist/src/assets/images');
      if (!existsSync(srcImages)) return;
      mkdirSync(destImages, { recursive: true });
      for (const entry of readdirSync(srcImages)) {
        const full = join(srcImages, entry);
        if (statSync(full).isFile()) {
          const dest = join(destImages, entry);
          if (!existsSync(dest)) {
            cpSync(full, dest);
          }
        }
      }
    },
  };
}

export default defineConfig({
  appType: 'spa',
  base: './',
  plugins: [react(), copyStaticImagesPlugin()],
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});
