import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    target: 'esnext',
    outDir: 'dist',
    assetsInlineLimit: 4096,
    sourcemap: false
  },
  server: {
    host: '127.0.0.1',
    port: 8080
  }
});
