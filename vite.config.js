import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { defineConfig } from 'vite';

const OUT = resolve(import.meta.dirname, 'dist');

// Names the offline copy after the contents of every file, so players get new files after every change (from Critter Crate).
function offlineName() {
  return {
    name: 'offline-name',
    apply: 'build',
    closeBundle() {
      const files = readdirSync(OUT, { recursive: true, withFileTypes: true })
        .filter((f) => f.isFile())
        .map((f) => relative(OUT, join(f.parentPath, f.name)).replace(/\\/g, '/'))
        .sort();
      const hash = createHash('sha256');
      for (const f of files) hash.update(f).update(readFileSync(join(OUT, f)));
      const name = 'hydroblast-' + hash.digest('hex').slice(0, 10);
      const sw = readFileSync(join(OUT, 'sw.js'), 'utf8');
      if (!sw.includes("'hydroblast-BUILD'")) throw new Error('sw.js has no hydroblast-BUILD to replace');
      writeFileSync(join(OUT, 'sw.js'), sw.replace("'hydroblast-BUILD'", `'${name}'`));
      this.info(`offline copy ${name}`);
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [offlineName()],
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
