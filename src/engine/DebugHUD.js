/**
 * Real-Time FPS Profiler, Renderer Telemetry & Time-Scale Controller
 * - Tracks rolling FPS, 1% low FPS, frame time (ms), and draws a live 60-frame sparkline
 * - Reports Three.js draw calls, triangles, active ballistic water droplets & mist sprites
 * - Controls simulation time-scale from 0.0x (freeze frame) & 0.1x (bullet-time) up to 4.0x fast-forward
 *   while keeping camera movement silky-smooth at realtime!
 * - Off for players. Open the game with ?debug, or tap the washer name in the ☰ menu seven times, to turn it on or off.
 */

const SPEED_PRESETS = [
  { label: '0×', value: 0.0, title: 'Freeze-Frame Simulation' },
  { label: '0.1×', value: 0.1, title: 'Bullet-Time Water Physics' },
  { label: '0.25×', value: 0.25, title: 'Quarter Speed Slow-Mo' },
  { label: '0.5×', value: 0.5, title: 'Half Speed' },
  { label: '1×', value: 1.0, title: 'Realtime (Default)' },
  { label: '2×', value: 2.0, title: '2× Fast Forward' },
  { label: '4×', value: 4.0, title: '4× Turbo Simulation' }
];

const SECRET_TAPS = 7;
const SECRET_TAP_GAP_MS = 1500;

export class DebugHUD {
  constructor(onTimeScaleChange) {
    this.onTimeScaleChange = onTimeScaleChange;
    this.timeScale = 1.0;
    this.expanded = window.innerWidth > 820;

    this.frameTimes = new Float32Array(90);
    this.frameCursor = 0;
    this.frameFilled = 0;
    this.uiAccum = 0;

    this._bindDom();
    this._renderPresets();
    this.setTimeScale(1.0);
    this.setEnabled(new URLSearchParams(window.location.search).has('debug'));
    if (!this.expanded && this.bodyWrap && this.toggleBtn) {
      this.bodyWrap.classList.add('collapsed');
      this.toggleBtn.textContent = '▸';
      this.toggleBtn.setAttribute('aria-expanded', 'false');
    }
  }

  _bindDom() {
    this.panel = document.getElementById('debug-panel');
    this.toggleBtn = document.getElementById('btn-debug-toggle');
    this.fpsValue = document.getElementById('dbg-fps');
    this.lowFpsValue = document.getElementById('dbg-low-fps');
    this.msValue = document.getElementById('dbg-ms');
    this.callsValue = document.getElementById('dbg-calls');
    this.trisValue = document.getElementById('dbg-tris');
    this.culledValue = document.getElementById('dbg-culled');
    this.resValue = document.getElementById('dbg-res');
    this.dropsValue = document.getElementById('dbg-drops');
    this.mistValue = document.getElementById('dbg-mist');
    this.speedLabel = document.getElementById('dbg-speed-label');
    this.speedSlider = document.getElementById('dbg-speed-slider');
    this.presetsWrap = document.getElementById('dbg-speed-presets');
    this.bodyWrap = document.getElementById('dbg-body');
    this.canvas = document.getElementById('dbg-sparkline');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;

    if (this.toggleBtn) {
      this.toggleBtn.addEventListener('click', () => this.toggleExpanded());
    }

    if (this.speedSlider) {
      this.speedSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        this.setTimeScale(val);
      });
    }

    let taps = 0;
    let lastTap = 0;
    document.getElementById('rig-chip')?.addEventListener('click', () => {
      const now = performance.now();
      taps = now - lastTap < SECRET_TAP_GAP_MS ? taps + 1 : 1;
      lastTap = now;
      if (taps === SECRET_TAPS) {
        taps = 0;
        this.setEnabled(!this.enabled);
      }
    });

    // Keyboard shortcuts while enabled: P toggles debugger details, [ slows down, ] speeds up, \ resets to 1x
    window.addEventListener('keydown', (e) => {
      if (!this.enabled) return;
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.code === 'KeyP') {
        if (this.panel.classList.contains('hidden')) {
          this.panel.classList.remove('hidden');
        } else {
          this.panel.classList.add('hidden');
        }
      } else if (e.code === 'BracketLeft') {
        this.stepPreset(-1);
      } else if (e.code === 'BracketRight') {
        this.stepPreset(1);
      } else if (e.code === 'Backslash') {
        this.setTimeScale(1.0);
      }
    });
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    this.panel.classList.toggle('hidden', !enabled);
    if (!enabled) this.setTimeScale(1.0);
  }

  _renderPresets() {
    if (!this.presetsWrap) return;
    this.presetsWrap.innerHTML = '';
    for (const p of SPEED_PRESETS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dbg-preset-btn';
      btn.dataset.speed = String(p.value);
      btn.textContent = p.label;
      btn.title = p.title;
      btn.addEventListener('click', () => this.setTimeScale(p.value));
      this.presetsWrap.appendChild(btn);
    }
  }

  toggleExpanded() {
    this.expanded = !this.expanded;
    if (this.bodyWrap) {
      this.bodyWrap.classList.toggle('collapsed', !this.expanded);
    }
    if (this.toggleBtn) {
      this.toggleBtn.textContent = this.expanded ? '▾' : '▸';
      this.toggleBtn.setAttribute('aria-expanded', String(this.expanded));
    }
  }

  stepPreset(dir) {
    let closestIdx = 0;
    let bestDiff = Infinity;
    SPEED_PRESETS.forEach((p, idx) => {
      const diff = Math.abs(p.value - this.timeScale);
      if (diff < bestDiff) {
        bestDiff = diff;
        closestIdx = idx;
      }
    });
    const nextIdx = Math.max(0, Math.min(SPEED_PRESETS.length - 1, closestIdx + dir));
    this.setTimeScale(SPEED_PRESETS[nextIdx].value);
  }

  setTimeScale(scale) {
    this.timeScale = Math.max(0, Math.min(5.0, Math.round(scale * 100) / 100));
    if (this.speedSlider) {
      this.speedSlider.value = String(this.timeScale);
    }
    if (this.speedLabel) {
      const mode =
        this.timeScale === 0 ? 'PAUSED'
        : this.timeScale < 0.99 ? 'SLOW-MO'
        : this.timeScale > 1.01 ? 'FAST'
        : 'REALTIME';
      this.speedLabel.textContent = `${this.timeScale.toFixed(2).replace(/\.00$/, '.0')}× · ${mode}`;
      this.speedLabel.dataset.mode = mode.toLowerCase();
    }
    if (this.presetsWrap) {
      for (const btn of this.presetsWrap.children) {
        const v = parseFloat(btn.dataset.speed);
        btn.classList.toggle('active', Math.abs(v - this.timeScale) < 0.015);
      }
    }
    if (this.onTimeScaleChange) {
      this.onTimeScaleChange(this.timeScale);
    }
  }

  recordFrame(rawDtSec, renderer, stats) {
    const ms = Math.max(0.1, rawDtSec * 1000);
    this.frameTimes[this.frameCursor] = ms;
    this.frameCursor = (this.frameCursor + 1) % this.frameTimes.length;
    if (this.frameFilled < this.frameTimes.length) this.frameFilled++;

    this.uiAccum += rawDtSec;
    if (this.uiAccum < 0.14) return;
    this.uiAccum = 0;

    // Compute average FPS & 1% low FPS across ring buffer
    const n = this.frameFilled;
    if (n === 0) return;

    let sumMs = 0;
    const sorted = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const v = this.frameTimes[i];
      sumMs += v;
      sorted[i] = v;
    }
    sorted.sort();
    const avgMs = sumMs / n;
    const fps = Math.round(1000 / avgMs);
    const p99Ms = sorted[Math.min(n - 1, Math.floor(n * 0.95))];
    const lowFps = Math.round(1000 / Math.max(0.1, p99Ms));

    if (this.fpsValue) {
      this.fpsValue.textContent = `${fps} FPS`;
      this.fpsValue.className = `dbg-fps-num ${fps >= 45 ? 'good' : fps >= 30 ? 'warn' : 'bad'}`;
    }
    if (this.lowFpsValue) this.lowFpsValue.textContent = `${lowFps}`;
    if (this.msValue) this.msValue.textContent = `${avgMs.toFixed(1)} ms`;

    if (renderer && renderer.info) {
      if (this.callsValue) this.callsValue.textContent = String(renderer.info.render.calls);
      if (this.trisValue) {
        const tris = renderer.info.render.triangles;
        this.trisValue.textContent = tris >= 1000 ? `${(tris / 1000).toFixed(1)}k` : String(tris);
      }
    }
    if (stats) {
      if (this.dropsValue) this.dropsValue.textContent = String(stats.droplets ?? 0);
      if (this.mistValue) this.mistValue.textContent = String(stats.mist ?? 0);
      if (this.culledValue) this.culledValue.textContent = String(stats.culled ?? 0);
      if (this.resValue) this.resValue.textContent = `${Math.round((stats.resScale ?? 1) * 100)}%`;
    }

    if (this.expanded && this.ctx) {
      this._drawSparkline();
    }
  }

  _drawSparkline() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Subtle 45 FPS target line (22.2ms)
    ctx.strokeStyle = 'rgba(74, 222, 128, 0.25)';
    ctx.lineWidth = 1;
    const y45 = h - (22.22 / 45) * h;
    ctx.beginPath();
    ctx.moveTo(0, y45);
    ctx.lineTo(w, y45);
    ctx.stroke();

    const len = this.frameTimes.length;
    const barW = w / len;
    for (let i = 0; i < len; i++) {
      const idx = (this.frameCursor + i) % len;
      const ms = this.frameTimes[idx];
      if (ms <= 0) continue;
      const norm = Math.min(1, ms / 45);
      const bh = Math.max(2, norm * h);
      const fps = 1000 / ms;
      ctx.fillStyle = fps >= 45 ? '#4ade80' : fps >= 30 ? '#fbbf24' : '#f87171';
      ctx.fillRect(i * barW, h - bh, Math.max(1.4, barW - 0.8), bh);
    }
  }
}
