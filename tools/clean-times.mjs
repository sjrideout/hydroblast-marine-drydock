// Measures how long each job takes, with a stand-in player at real walking and aiming speed. The clock runs fast, so a 5 minute job takes seconds.
// npm i --no-save playwright && node tools/clean-times.mjs '[{"job":"jet_ski","washer":"harborcraft_1800","nozzle":"25"}]'
import { createServer } from 'vite';
import { chromium } from 'playwright';
const runs = JSON.parse(process.argv[2]);
const server = process.env.GAME_URL ? null : await createServer({ server: { port: 0, hmr: false, watch: null }, logLevel: 'error' }); await server?.listen();
const browser = await chromium.launch({ args: ['--use-angle=metal', '--ignore-gpu-blocklist', '--enable-gpu'] });
const page = await browser.newPage({ viewport: { width: 844, height: 390 } });
page.on('pageerror', e => console.error('page error', e.message));
await page.route(/\/src\/main\.js/, async r => { const x = await r.fetch(); await r.fulfill({ response: x, body: (await x.text()).replace('new HydroBlastGame();', 'window.__game = new HydroBlastGame(); window.__jobs = JOBS; window.__nozzles = NOZZLES; window.__threshold = window.__threshold || 0.09;') }); });
await page.goto(process.env.GAME_URL ?? server.resolvedUrls.local[0]);
await page.waitForFunction(() => window.__game && document.getElementById('loading-veil').classList.contains('hidden'), null, { timeout: 120000 });
await page.evaluate(async () => { const b = await import('/tools/bot.js'); window.__bot = b; await b.setup(window.__game); });
for (const run of runs) { const t0 = Date.now(); const r = await page.evaluate(o => window.__bot.play(window.__game, o), run); r.real = Math.round((Date.now() - t0) / 1000); console.log(JSON.stringify(r)); }
await browser.close(); await server?.close(); process.exit(0);
