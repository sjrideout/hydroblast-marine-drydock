// Opens the finished game in a browser, the way a player would, and fails if anything goes wrong.
// Run it with: npm install --no-save playwright@1.63.0 && npx playwright install chromium && node tests/smoke.mjs
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { chromium } from 'playwright';
import { Outline } from '../src/engine/TouchMoves.js';

const DIR = 'dist'; // run npm run build first
const VIEW = { width: 844, height: 390 };
const READY = () => document.getElementById('loading-veil').classList.contains('hidden') && document.getElementById('job-title')?.textContent;
const OFFLINE = false; // boats are saved as they are first used, so a first visit cannot go offline straight away

const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.wasm': 'application/wasm', '.txt': 'text/plain'
};
const ROOT = resolve(import.meta.dirname, '..', DIR);
const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const file = join(ROOT, path === '/' ? 'index.html' : path);
  if (!file.startsWith(ROOT) || !existsSync(file) || !statSync(file).isFile()) return void res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-cache' });
  res.end(readFileSync(file));
});
await new Promise(done => server.listen(0, done));
const url = `http://localhost:${server.address().port}/`;

const problems = [];
const check = (ok, what) => void (ok ? console.log('ok   ' + what) : problems.push(what));
// The way around a job, for the Circle and Map controls: here a plain 2 by 6 metre box with points inside it.
const around = new Outline([[-1, -3], [1, -3], [1, 3], [-1, 3], [0, 0], [0.5, 2], [1, 0]]);
let jump = 0, drift = 0, tooNear = 0;
for (let u = 0; u < around.length; u += 0.05) {
  const a = around.at(u, 2), b = around.at(u + 0.05, 2), back = around.nearest(a.x, a.z);
  jump = Math.max(jump, Math.hypot(a.x - b.x, a.z - b.z));
  drift = Math.max(drift, Math.abs(around.between(back.u, u)), Math.abs(back.d - 2));
  tooNear = Math.max(tooNear, 2 - Math.hypot(Math.max(0, Math.abs(a.x) - 1), Math.max(0, Math.abs(a.z) - 3)));
}
check(jump < 0.06 && drift < 1e-6 && tooNear < 1e-6, 'the way around a job has no jumps and keeps its distance');

// Machines without a graphics chip, like GitHub's, draw in software, which is slow.
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  const context = await browser.newContext({ viewport: VIEW, hasTouch: true });
  // Other sites can be slow or down, and that should not fail the test.
  await context.route(u => !u.href.startsWith(url) && /^https?:$/.test(u.protocol), r => r.fulfill({ status: 200, body: '' }));
  const page = await context.newPage();
  page.setDefaultTimeout(180_000);
  page.on('pageerror', e => problems.push('error on the page: ' + e.message));
  page.on('console', m => m.type() === 'error' && problems.push('error in the console: ' + m.text()));
  page.on('response', r => r.status() >= 400 && problems.push(`${r.status()} for ${r.url()}`));

  await page.goto(url);
  await page.waitForFunction(READY);
  await page.waitForTimeout(1000);
  check(true, 'the game opens');

  // A new player gets the first tip, and an upright phone keeps every button on the screen.
  check(await page.locator('#guide').isVisible(), 'a new player sees the first tip');
  check(await page.textContent('#job-title') === 'Harbor Life Ring', 'a new player starts on the short first job');
  await page.setViewportSize({ width: 360, height: 740 });
  const cutOff = await page.evaluate(() => [...document.querySelectorAll('#hud button')]
    .filter(b => { const r = b.getBoundingClientRect(); return r.width && (r.left < 0 || r.right > innerWidth); }).map(b => b.id || b.textContent.trim()));
  check(!cutOff.length, 'every button fits on an upright phone' + (cutOff.length ? ': cut off ' + cutOff : ''));
  // The iPhone home screen rule makes the page taller, and must not do that in a browser tab.
  const fits = () => page.evaluate(() => {
    const canvas = document.querySelector('#canvas-container canvas').getBoundingClientRect();
    return document.documentElement.scrollHeight === innerHeight && Math.round(canvas.bottom) === innerHeight;
  });
  check(await fits(), 'the game exactly fills an upright browser tab');
  await page.setViewportSize(VIEW);
  await page.waitForTimeout(500);
  check(await fits(), 'the game exactly fills a sideways browser tab');

  // A player who saved a game before the short first job existed keeps it, and opens on the boat.
  await page.evaluate(() => localStorage.setItem('hydroblast_marine_save_v2', JSON.stringify({ money: 777, ownedWashers: ['harborcraft_1800', 'hydromax_2800'], activeWasherId: 'hydromax_2800', ownedUpgrades: [], completedJobs: ['jet_ski'], totalEarned: 1977 })));
  await page.reload();
  await page.waitForFunction(READY);
  check(await page.textContent('#job-title') === 'Center Console Fishing Boat', 'a returning player opens on the boat');
  check(await page.textContent('#cash-display') === '$777' && await page.textContent('#washer-name') === 'HydroMax 2800', 'a returning player keeps their money and washer');
  check(await page.locator('#guide').isHidden(), 'a returning player gets no tips');

  // Each way to move can be picked, shows its own controls, and is remembered.
  const shown = { circle: '.touch-dpad', map: '#move-map', stick: '#btn-hold-spray', arrows: '#btn-touch-mode' };
  for (const [mode, control] of Object.entries(shown)) {
    await page.locator('#btn-move-mode').tap();
    await page.locator(`[data-mode="${mode}"]`).tap();
    check(await page.locator(control).isVisible() && !(await page.locator('#move-dialog').isVisible()), `the ${mode} controls can be picked`);
  }
  check(await page.evaluate(() => localStorage.getItem('hydroblast_move_mode')) === 'arrows', 'the way to move is remembered');

  // Every picture and icon that phones and link previews ask for.
  const linked = await page.evaluate(() => [
    ...[...document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"],link[rel="manifest"]')].map(l => l.href),
    ...[...document.querySelectorAll('meta[property="og:image"]')].map(m => new URL(m.content).pathname)
  ].filter(h => !h.startsWith('data:')));
  for (const h of linked) {
    const r = await context.request.get(new URL(h, url).href);
    check(r.ok(), 'found ' + new URL(h, url).pathname);
  }

  if (OFFLINE) {
    await page.waitForFunction(() => navigator.serviceWorker.controller);
    await page.evaluate(() => navigator.serviceWorker.ready);
    await context.setOffline(true);
    await page.reload();
    await page.waitForFunction(READY);
    check(true, 'the game opens without a connection');
  }
} catch (e) {
  problems.push(e.message);
}
await browser.close();
server.close();
for (const p of new Set(problems)) console.error('FAIL ' + p);
process.exit(problems.length ? 1 : 0);
