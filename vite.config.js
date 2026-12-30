import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const rootDir = dirname(fileURLToPath(import.meta.url));

const input = {
  main: resolve(rootDir, 'index.html')
};

if (existsSync(resolve(rootDir, 'yuandan.html'))) {
  input.yuandan = resolve(rootDir, 'yuandan.html');
}

if (existsSync(resolve(rootDir, 'chunjie.html'))) {
  input.chunjie = resolve(rootDir, 'chunjie.html');
}

export default defineConfig({
  base: './',
  build: {
    target: 'es2020',
    assetsInlineLimit: 4096,
    rollupOptions: {
      input
    }
  },
  server: {
    host: true
  }
});
