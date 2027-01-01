// Runs a whole list of jobs, a few at a time: node tools/pool.mjs <plan.json> <out.jsonl> [how many at once]
import { createServer } from 'vite';
import { spawn } from 'node:child_process';
import { readFileSync, appendFileSync, writeFileSync } from 'node:fs';
const [plan, out, n = 2] = process.argv.slice(2), q = JSON.parse(readFileSync(plan)); writeFileSync(out, '');
const server = await createServer({ server: { port: 0, hmr: false, watch: null }, logLevel: 'error' }); await server.listen();
const env = { ...process.env, GAME_URL: server.resolvedUrls.local[0] };
await Promise.all(Array.from({ length: +n }, (_, i) => new Promise(done => {
  const c = spawn('nice', ['node', 'tools/clean-times.mjs', JSON.stringify(q.filter((_, k) => k % n === i))], { env });
  c.stdout.on('data', x => appendFileSync(out, x)); c.stderr.on('data', x => process.stderr.write(x)); c.on('close', done);
})));
await server.close(); process.exit(0);
