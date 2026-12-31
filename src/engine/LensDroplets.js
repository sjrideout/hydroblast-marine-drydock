/**
 * Camera Lens Water-Droplet Splatter FX
 * Renders subtle glassy water beads on the viewport when spraying up close (< 2.2m),
 * with gravity sliding, coalescing trails, specular sky crescents, and smooth evaporation.
 */
export class LensDroplets {
  constructor(canvasEl) {
    this.canvas = canvasEl;
    this.ctx = canvasEl ? canvasEl.getContext('2d') : null;
    this.drops = [];
    this.maxDrops = 36;
    this.spawnAccum = 0;

    if (this.canvas) {
      this._resize();
      window.addEventListener('resize', () => this._resize());
    }
  }

  _resize() {
    if (!this.canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.canvas.width = Math.floor(this.w * dpr);
    this.canvas.height = Math.floor(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  spawnSplash(intensity = 1.0) {
    if (!this.ctx || this.drops.length >= this.maxDrops) return;
    // Favor outer lens edges so the center aim reticle stays crystal clear!
    let x = Math.random() * this.w;
    let y = Math.random() * this.h;
    const dx = (x - this.w * 0.5) / (this.w * 0.5);
    const dy = (y - this.h * 0.5) / (this.h * 0.5);
    if (dx * dx + dy * dy < 0.22) {
      const ang = Math.atan2(dy || 0.1, dx || 0.1);
      x = this.w * (0.5 + Math.cos(ang) * (0.35 + Math.random() * 0.12));
      y = this.h * (0.5 + Math.sin(ang) * (0.35 + Math.random() * 0.12));
    }

    const r = (4 + Math.random() * 11) * (0.75 + intensity * 0.35);
    this.drops.push({
      x,
      y,
      r,
      vy: r > 9 ? 14 + Math.random() * 24 : 2 + Math.random() * 6,
      alpha: 0.45 + Math.random() * 0.35,
      age: 0,
      life: 2.4 + Math.random() * 3.2
    });
  }

  update(simDt, closeSplashRate = 0) {
    if (!this.ctx) return;

    if (closeSplashRate > 0 && simDt > 0) {
      this.spawnAccum += closeSplashRate * simDt;
      while (this.spawnAccum >= 1.0) {
        this.spawnAccum -= 1.0;
        this.spawnSplash(Math.min(1.4, closeSplashRate * 0.15));
      }
    }

    if (this.drops.length === 0) return;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);

    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      d.age += simDt;
      if (d.age >= d.life || d.y - d.r > this.h) {
        this.drops.splice(i, 1);
        continue;
      }

      // Larger drops slide downward with slight viscous wobble; tiny micro-beads cling in place
      if (d.r > 8.5) {
        d.vy = Math.min(85, d.vy + 22 * simDt);
        d.y += d.vy * simDt;
        d.x += Math.sin(d.age * 4.5 + d.r) * 4 * simDt;
      }

      const lifeT = d.age / d.life;
      const fade = lifeT < 0.12 ? lifeT / 0.12 : 1.0 - Math.pow(Math.max(0, (lifeT - 0.35) / 0.65), 1.6);
      const a = d.alpha * fade;
      if (a <= 0.01) continue;

      const rx = d.r * 0.92;
      const ry = d.r * (d.r > 8.5 ? 1.18 : 1.02);

      // Glassy drop shadow rim
      ctx.save();
      ctx.translate(d.x, d.y);

      const grad = ctx.createRadialGradient(-rx * 0.25, -ry * 0.3, rx * 0.1, 0, 0, ry);
      grad.addColorStop(0, `rgba(255, 255, 255, ${a * 0.52})`);
      grad.addColorStop(0.55, `rgba(186, 230, 253, ${a * 0.16})`);
      grad.addColorStop(0.88, `rgba(14, 116, 144, ${a * 0.22})`);
      grad.addColorStop(1, `rgba(255, 255, 255, ${a * 0.38})`);

      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Bottom caustic crescent highlight (classic real lens droplet look!)
      ctx.beginPath();
      ctx.arc(0, ry * 0.12, rx * 0.65, 0.25 * Math.PI, 0.75 * Math.PI);
      ctx.strokeStyle = `rgba(255, 255, 255, ${a * 0.65})`;
      ctx.lineWidth = Math.max(1, d.r * 0.16);
      ctx.lineCap = 'round';
      ctx.stroke();

      // Tiny crisp top specular dot
      ctx.beginPath();
      ctx.arc(-rx * 0.28, -ry * 0.32, Math.max(1, d.r * 0.18), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${a * 0.85})`;
      ctx.fill();

      ctx.restore();
    }

    if (this.drops.length === 0) {
      ctx.clearRect(0, 0, this.w, this.h);
    }
  }

  clear() {
    this.drops.length = 0;
    if (this.ctx) this.ctx.clearRect(0, 0, this.w, this.h);
  }
}
