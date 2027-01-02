import * as THREE from 'three';

/**
 * The ways to get around on a touch screen. The player picks one; it is remembered.
 *  - circle: you always face the job and slide around it. Drag beside it, or hold the arrows.
 *  - map:    a small map of the job. Tap or drag on it to go there.
 *  - stick:  a thumb stick walks, the other thumb looks around and holds the Spray button.
 *  - arrows: the first version, walking with an arrow pad. CameraRig does it by itself.
 */
export const MOVE_MODES = [
  { id: 'circle', name: 'Circle', how: 'You always face the job. The arrows take you around it, or drag in the empty space beside it. Hold the spray near the edge of the screen and the view follows.' },
  { id: 'map', name: 'Map', how: 'Tap a place on the small map and you go there. Drag on the map to slide around.' },
  { id: 'stick', name: 'Stick', how: 'Left thumb walks. Right thumb looks around. Hold Spray and drag to aim.' },
  { id: 'arrows', name: 'Arrows', how: 'The arrows walk. Drag to spray, and drag with two fingers to look around.' }
];
const KEY = 'hydroblast_move_mode';

export function loadMoveMode() {
  let id = null;
  try { id = localStorage.getItem(KEY); } catch (_) {}
  return MOVE_MODES.some((m) => m.id === id) ? id : 'circle';
}
export function saveMoveMode(id) {
  try { localStorage.setItem(KEY, id); } catch (_) {}
}

const TAU = Math.PI * 2;
const clamp = THREE.MathUtils.clamp;
const D0 = 2.5;          // the distance from the job at which the way around is measured, in metres
const BODY = 0.75;       // how near the stick may walk to the job
const STICK_PX = 46;
const WORLD = 9.1, LOW = 0.6, HIGH = 5.3;

/** The way around a job: its outline seen from above, and everything a given distance outside it. */
export class Outline {
  constructor(points) {
    this.hull = convexHull(points);
    this.parts = []; // sides and corners in turn, each with its length at distance D0
    this.length = 0;
    const n = this.hull.length;
    const sides = this.hull.map((a, i) => {
      const b = this.hull[(i + 1) % n], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      return { a, b, len, angle: Math.atan2(-(b[0] - a[0]), b[1] - a[1]) }; // angle of the outward normal
    });
    sides.forEach((s, i) => {
      const next = sides[(i + 1) % n].angle;
      const turn = (((next - s.angle) % TAU) + TAU) % TAU;
      this.parts.push({ ...s, turn: 0, start: this.length }); this.length += s.len;
      this.parts.push({ a: s.b, angle: s.angle, len: turn * D0, turn, start: this.length }); this.length += turn * D0;
    });
  }

  wrap(u) { return ((u % this.length) + this.length) % this.length; }

  // Places count up towards your left as you face the job.

  /** Shortest way from one place to another, with its direction. */
  between(from, to) {
    const d = this.wrap(to - from);
    return d > this.length / 2 ? d - this.length : d;
  }

  /** Where you stand at u, d metres out, and the direction pointing away from the job. */
  at(u, d) {
    u = this.wrap(u);
    const p = this.parts.find((x) => u < x.start + x.len) ?? this.parts[this.parts.length - 1];
    const t = p.len ? clamp((u - p.start) / p.len, 0, 1) : 0;
    const angle = p.angle + p.turn * t;
    const nx = Math.cos(angle), nz = Math.sin(angle);
    const x = p.b ? p.a[0] + (p.b[0] - p.a[0]) * t : p.a[0];
    const z = p.b ? p.a[1] + (p.b[1] - p.a[1]) * t : p.a[1];
    return { x: x + nx * d, z: z + nz * d, nx, nz };
  }

  /** The place on the way around that is nearest to a point. */
  nearest(x, z) {
    let best = null;
    for (let i = 0; i < this.parts.length; i += 2) {
      const s = this.parts[i], ex = s.b[0] - s.a[0], ez = s.b[1] - s.a[1];
      const t = clamp(((x - s.a[0]) * ex + (z - s.a[1]) * ez) / (s.len * s.len), 0, 1);
      const dx = x - s.a[0] - ex * t, dz = z - s.a[1] - ez * t, dist = Math.hypot(dx, dz);
      if (!best || dist < best.dist - 1e-9) best = { i, t, dx, dz, dist };
    }
    const s = this.parts[best.i];
    const inside = best.dx * Math.cos(s.angle) + best.dz * Math.sin(s.angle) < 0;
    const corner = best.t === 1 ? this.parts[best.i + 1] : best.t === 0 ? this.parts[(best.i + this.parts.length - 1) % this.parts.length] : null;
    if (!corner || inside) return { u: this.wrap(s.start + best.t * s.len), d: inside ? 0 : best.dist };
    const off = (((Math.atan2(best.dz, best.dx) - corner.angle) % TAU) + TAU) % TAU;
    return { u: this.wrap(corner.start + Math.min(off, corner.turn) * D0), d: best.dist };
  }
}

function convexHull(points) {
  const p = points.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const side = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list) => {
    const out = [];
    for (const q of list) {
      while (out.length > 1 && side(out[out.length - 2], out[out.length - 1], q) <= 1e-4) out.pop();
      out.push(q);
    }
    return out.slice(0, -1);
  };
  return [...half(p), ...half(p.reverse())];
}

export class TouchMoves {
  /** ui: { stick, knob, map, sprayBtn } elements. hitsJob(x, y) returns what is on the job at that place on the screen. */
  constructor(rig, ui, hitsJob) {
    this.rig = rig;
    this.ui = ui;
    this.hitsJob = hitsJob;
    this.mode = 'arrows';
    this.range = 4.8;
    this.targets = [];
    this.touches = new Map();
    this._bindMap();
    this._bindSprayButton();
    window.addEventListener('resize', () => this.mode === 'stick' && this._aimCentre());
    rig.mover = this;
  }

  get active() { return this.mode !== 'arrows'; }
  get onPath() { return Boolean(this.outline) && (this.mode === 'circle' || this.mode === 'map'); }

  setMode(mode) {
    this.mode = mode;
    this.release();
    this.rig.poseAnim = null;
    if (mode === 'stick') this._aimCentre();
    if (this.onPath) this._join();
  }

  /** Lets go of everything, for example when a dialog opens or the app goes to the background. */
  release() {
    this.touches.clear();
    this.stickId = this.lookId = this.pinch = this.tapStart = null;
    this.rig.analog.set(0, 0);
    this.ui.stick.classList.remove('held');
    this.ui.sprayBtn.classList.remove('pressed');
    this.ui.knob.style.transform = this.ui.stick.style.transform = '';
    this.edgeTime = 0;
    this._spray(false);
  }

  /** Learns the shape of a new job. The camera is already at the job's first view. */
  setJob(job, targets) {
    this.targets = targets.map((mesh) => ({ mesh, inverse: mesh.matrixWorld.clone().invert() }));
    const pts = [];
    this.top = 0;
    for (const { mesh } of this.targets) {
      const pos = mesh.geometry.attributes.position, step = Math.max(1, Math.floor(pos.count / 9000));
      for (let i = 0; i < pos.count; i += step) {
        _p.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld);
        pts.push([_p.x, _p.z]);
        this.top = Math.max(this.top, _p.y);
      }
    }
    // Pavement and pools are washed from above, so the way around runs over them instead of outside them.
    this.flat = this.top < 0.6 || job.category === 'pools';
    this.outline = new Outline(this.flat ? pts.map(([x, z]) => [x * 0.3, z * 0.3]) : pts);
    const reach = Math.max(...this.outline.hull.map(([x, z]) => Math.max(Math.abs(x), Math.abs(z))));
    // You look at the nearest place on a line through the middle of the job: straight at a long side, and back at the job from its ends.
    const hx = Math.max(...pts.map(([x]) => Math.abs(x))), hz = Math.max(...pts.map(([, z]) => Math.abs(z)));
    this.spine = { x: Math.max(0, hx - hz) * 0.75, z: Math.max(0, hz - hx) * 0.75 };
    // The first job has dirt on one side only: you always look at its middle, and View never leads behind it.
    this.front = job.isFirstJob ? this.outline.nearest(job.cameraStart.pos[0], job.cameraStart.pos[2]).u : null;
    this.lookY = job.isFirstJob ? job.cameraStart.target[1] : null;
    if (job.isFirstJob) this.spine = { x: 0, z: 0 };
    this.dMin = this.flat ? 0.3 : 1.1;
    this.dMax = clamp(WORLD - reach, 2, this.flat ? 5.5 : 5);
    this.maxY = clamp(this.flat ? 3.6 : this.top + 1.3, 2.2, HIGH);
    this.shape = pts;
    this.size = Math.max(...pts.map(([x, z]) => Math.max(Math.abs(x), Math.abs(z))));
    this.focused = false;
    this._drawShape();
    if (this.onPath) this._join();
  }

  /** Puts the camera on the way around, at the place nearest to where it is. */
  _join() {
    const c = this.rig.camera.position, near = this.outline.nearest(c.x, c.z);
    this.homeD = clamp(near.d, 1.8, Math.min(this.range * 0.62, this.dMax));
    if (this.flat) this.homeD = Math.min(3.2, this.dMax);
    this.now = { u: near.u, d: this.homeD, y: clamp(c.y, LOW, this.maxY), yaw: 0, pitch: 0 };
    this.goal = { ...this.now };
  }

  /* ---------- going places ---------- */

  goTo(u) {
    this.goal.d = Math.max(this.goal.d, this.dMin); // back out before going around
    Object.assign(this.goal, { u: this.outline.wrap(u), yaw: 0, pitch: 0 });
    this.focused = false;
  }

  /** The View button: a quarter of the way around, without cutting through the boat. */
  nextSide() {
    if (this.front !== null) { // the first job: a closer look and back, always from the front
      const close = this.goal.d > 1.6;
      this.goTo(this.front);
      this.goal.d = close ? 1.4 : this.homeD;
      return;
    }
    this.goal.d = this.homeD;
    this.goTo(this.goal.u + this.outline.length / 4);
  }

  /** Goes to stand right in front of a spot, or back out if that is where you already are. */
  focus(hit) {
    if (this.focused) {
      this.goal.d = this.homeD; this.goal.yaw = this.goal.pitch = 0; this.focused = false;
      return;
    }
    const spot = hit.point, c = this.rig.camera.position;
    _n.copy(hit.normal);
    _p.copy(c).sub(spot);
    if (_n.dot(_p) < 0) _n.negate();
    const up = Math.abs(_n.y) > 0.75;
    _n.y = 0;
    _n.add(_p.setY(0).normalize()).normalize(); // between straight in front of it and where you already are
    this.goal.u = this.flat ? this.goal.u : this.outline.nearest(spot.x + _n.x * 4, spot.z + _n.z * 4).u;
    this.goal.y = clamp(spot.y + (up ? 1.5 : 0.35), LOW, this.maxY);
    this._standBack(spot, Math.min(2.4, this.range * 0.5));
    this.focused = true;
  }

  /** The "Step closer" button. */
  stepCloser(spot) {
    this.goal.u = this.flat ? this.goal.u : this.outline.nearest(spot.x, spot.z).u;
    this.goal.y = clamp(this.goal.y, spot.y - 1.2, Math.max(LOW, spot.y + 1.6));
    this._standBack(spot, this.range * 0.62);
  }

  /** From goal.u, stands so that the spot is the given distance away and in the middle of the view. */
  _standBack(spot, dist) {
    const g = this.goal, foot = this.outline.at(g.u, 0);
    const depth = (foot.x - spot.x) * foot.nx + (foot.z - spot.z) * foot.nz; // how far inside the outline the spot is
    const flatDist = Math.sqrt(Math.max(0.5, dist * dist - (g.y - spot.y) ** 2));
    g.d = clamp(flatDist - depth, this._nearest(g.u, g.y), this.dMax);
    const at = this.outline.at(g.u, g.d), dx = spot.x - at.x, dz = spot.z - at.z;
    g.yaw = wrapAngle(Math.atan2(-dx, -dz) - this._restYaw(at));
    g.pitch = Math.atan2(spot.y - g.y, Math.hypot(dx, dz)) - this._restPitch(g.y, g.d);
  }

  /** Is this place clear of the job? */
  _clear(x, y, z) {
    return this.targets.every(({ mesh, inverse }) => {
      const near = mesh.geometry.boundsTree?.closestPointToPoint(_p.set(x, y, z).applyMatrix4(inverse), _near);
      return !near || _q.copy(near.point).applyMatrix4(mesh.matrixWorld).distanceTo(_p.set(x, y, z)) > BODY;
    });
  }

  /** How far in you can lean from here: over a low side to wash the deck, but never into the job. */
  _nearest(u, y) {
    if (this.flat) return this.dMin;
    let d = this.dMin;
    for (let next = d - 0.2; next > -4; next -= 0.2) {
      const at = this.outline.at(u, next);
      const inX = at.x - clamp(at.x, -this.spine.x, this.spine.x), inZ = at.z - clamp(at.z, -this.spine.z, this.spine.z);
      if (Math.hypot(inX, inZ) < 0.5 || inX * at.nx + inZ * at.nz < 0 || !this._clear(at.x, y, at.z)) break;
      d = next;
    }
    return d;
  }

  _restYaw({ x, z }) {
    return Math.atan2(x - clamp(x, -this.spine.x, this.spine.x), z - clamp(z, -this.spine.z, this.spine.z));
  }

  /** Where you look when you have not turned your head: low down at the sides, high up at the top. */
  _restPitch(y, d) {
    if (this.flat) return Math.atan2(0.1 - y, d + 0.2);
    if (this.lookY !== null) return Math.atan2(this.lookY - y, Math.max(0.8, d + 0.2));
    const t = clamp((y - LOW) / (this.maxY - LOW), 0, 1);
    const look = THREE.MathUtils.lerp(Math.min(1, this.top * 0.45), this.top * 0.72, t);
    return Math.atan2(look - y, Math.max(0.8, d + 0.5));
  }

  update(dt) {
    const g = this.goal, now = this.now, v = this.rig.virtualInput;
    if (v.left || v.right) this.goTo(g.u + (v.left ? 1 : -1) * 2.6 * dt);
    if (v.forward || v.back) g.d = Math.min(this.dMax, g.d + (v.back ? 1 : -1) * 2.2 * dt);
    if (v.up || v.down) { g.y = clamp(g.y + (v.up ? 1 : -1) * 2.2 * dt, LOW, this.maxY); g.pitch = 0; }
    if (this.mode === 'circle') this._followSpray(dt);
    if (g.d < this.dMin) g.d = Math.max(g.d, this._nearest(g.u, g.y));

    const k = 1 - Math.exp(-9 * dt), before = now.u;
    const way = this.outline.between(now.u, g.u);
    now.u = this.outline.wrap(now.u + clamp(way * k, -8 * dt, 8 * dt));
    for (const key of ['d', 'y', 'yaw', 'pitch']) now[key] += (g[key] - now[key]) * k;

    const at = this.outline.at(now.u, now.d), rig = this.rig;
    rig.camera.position.set(clamp(at.x, -WORLD, WORLD), now.y, clamp(at.z, -WORLD, WORLD));
    rig.eyeHeight = rig.targetEyeHeight = now.y;
    rig.yaw = this._restYaw(at) + now.yaw;
    rig.pitch = clamp(this._restPitch(now.y, now.d) + now.pitch, -1.25, 1.15);
    rig.isMoving = Math.abs(this.outline.between(before, now.u)) > 0.4 * dt;
    rig._applyRotation();
    if (this.mode === 'map') this._drawMap();
  }

  /** Spray held near the edge of the screen pulls the view along, so one thumb can wash a whole side. */
  _followSpray(dt) {
    const ndc = this.rig.pointerNDC;
    const x = Math.abs(ndc.x) > 0.68 ? Math.sign(ndc.x) * (Math.abs(ndc.x) - 0.68) / 0.32 : 0;
    const y = ndc.y > 0.55 ? (ndc.y - 0.55) / 0.45 : ndc.y < -0.5 ? (ndc.y + 0.5) / 0.5 : 0;
    this.edgeTime = this.spraying && (x || y) ? this.edgeTime + dt : 0;
    const push = clamp((this.edgeTime - 0.3) / 0.5, 0, 1); // strokes that only touch the edge do nothing
    if (!push) return;
    if (x) {
      const { yaw, pitch } = this.goal;
      this.goTo(this.goal.u - x * 1.5 * push * dt);
      Object.assign(this.goal, { yaw, pitch }); // no turning of the head in the middle of a stroke
    }
    if (y) this.goal.y = clamp(this.goal.y + y * 1.0 * push * dt, LOW, this.maxY);
  }

  /** Keeps the stick from walking into the job: you slide along it instead. */
  keepOut() {
    if (this.mode !== 'stick') return;
    const c = this.rig.camera.position;
    for (const { mesh, inverse } of this.targets) {
      const tree = mesh.geometry.boundsTree;
      if (!tree?.closestPointToPoint(_p.copy(c).applyMatrix4(inverse), _near)) continue;
      const q = _q.copy(_near.point).applyMatrix4(mesh.matrixWorld);
      const dx = c.x - q.x, dz = c.z - q.z, dy = Math.abs(c.y - q.y), flat = Math.hypot(dx, dz);
      if (flat < 1e-3 || dy > flat * 1.2) continue; // above or below it
      const need = Math.sqrt(Math.max(0, BODY * BODY - dy * dy)) - flat;
      if (need > 0) { c.x += (dx / flat) * need; c.z += (dz / flat) * need; }
    }
  }

  /* ---------- fingers ---------- */

  _spray(on) {
    if (this.spraying === on) return;
    this.spraying = on;
    this.rig.onTouchSpray?.(on);
  }

  _aimCentre() {
    this.rig.pointerNDC.set(0, 0);
    this.rig.onTouchReticle?.(window.innerWidth / 2, window.innerHeight / 2);
  }

  touchStart(e) {
    const down = new Set([...e.targetTouches].map((t) => t.identifier));
    for (const id of this.touches.keys()) if (!down.has(id)) this.touches.delete(id); // a lift the phone never told us about
    for (const t of e.changedTouches) this.touches.set(t.identifier, { x: t.clientX, y: t.clientY });
    if (this.mode === 'stick') {
      for (const t of e.changedTouches) {
        const left = t.clientX < window.innerWidth * 0.45 && t.clientY > window.innerHeight * 0.35;
        if (left && this.stickId == null) {
          this.stickId = t.identifier;
          this.stickFrom = { x: t.clientX, y: t.clientY };
          const el = this.ui.stick, r = el.getBoundingClientRect();
          el.classList.add('held');
          el.style.transform = `translate(${t.clientX - r.left - r.width / 2}px, ${t.clientY - r.top - r.height / 2}px)`;
        } else if (this.lookId == null) {
          this.lookId = t.identifier;
        }
      }
      return;
    }
    if (this.touches.size > 1) { // two fingers always move the view
      this._spray(false);
      this.drag = null;
      this.tapStart = null;
      this.pinch = this._pair();
      return;
    }
    const t = e.changedTouches[0];
    this.tapStart = { x: t.clientX, y: t.clientY, at: e.timeStamp };
    this.rig._aimAboveFinger(t.clientX, t.clientY);
    const ndc = this.rig.pointerNDC;
    this.drag = this.hitsJob(ndc.x, ndc.y) ? 'spray' : 'view';
    this._spray(this.drag === 'spray');
  }

  touchMove(e) {
    for (const t of e.changedTouches) {
      const last = this.touches.get(t.identifier);
      if (!last) continue;
      const dx = t.clientX - last.x, dy = t.clientY - last.y;
      last.x = t.clientX; last.y = t.clientY;
      if (this.mode === 'stick') {
        if (t.identifier === this.stickId) this._stick(t.clientX - this.stickFrom.x, t.clientY - this.stickFrom.y);
        else if (t.identifier === this.lookId) this._look(dx, dy);
      } else if (this.touches.size === 1) {
        if (this.drag === 'spray') this.rig._aimAboveFinger(t.clientX, t.clientY);
        else if (this.drag === 'view') this._swing(dx, dy);
      }
    }
    if (this.mode !== 'stick' && this.touches.size > 1 && this.pinch) {
      const now = this._pair(), g = this.goal;
      g.d = Math.min(this.dMax, g.d - (now.dist - this.pinch.dist) * 0.012);
      const dx = now.x - this.pinch.x, dy = now.y - this.pinch.y;
      if (this.mode === 'map') { // turn your head without leaving the spot
        g.yaw = clamp(g.yaw - dx * 0.0052, -1.2, 1.2);
        g.pitch = clamp(g.pitch - dy * 0.0046, -1, 1);
      } else this._swing(dx, dy);
      this.pinch = now;
    }
  }

  touchEnd(e) {
    for (const t of e.changedTouches) {
      this.touches.delete(t.identifier);
      if (t.identifier === this.stickId) {
        this.stickId = null;
        this.rig.analog.set(0, 0);
        this.ui.stick.classList.remove('held');
        this.ui.stick.style.transform = this.ui.knob.style.transform = '';
      }
      if (t.identifier === this.lookId) this.lookId = null;
      if (this.mode !== 'stick' && e.type === 'touchend') this._maybeDoubleTap(t, e.timeStamp);
    }
    if (this.mode === 'stick') return;
    this.pinch = null;
    this.drag = null; // after two fingers, the one left on the screen does nothing until it is lifted
    this._spray(false);
  }

  _maybeDoubleTap(t, at) {
    const s = this.tapStart;
    this.tapStart = null;
    if (!s || at - s.at > 230 || Math.hypot(t.clientX - s.x, t.clientY - s.y) > 14) { this.lastTap = null; return; }
    const first = this.lastTap;
    if (!first || at - first.at > 420 || Math.hypot(s.x - first.x, s.y - first.y) > 40) { this.lastTap = { ...s, at }; return; }
    this.lastTap = null;
    const hit = this.hitsJob((t.clientX / window.innerWidth) * 2 - 1, 1 - (t.clientY / window.innerHeight) * 2); // the spot under the finger itself
    if (hit) this.focus(hit);
  }

  _pair() {
    const [a, b] = [...this.touches.values()];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, dist: Math.hypot(a.x - b.x, a.y - b.y) };
  }

  /** Dragging the view: the job turns with the finger. */
  _swing(dx, dy) {
    if (Math.abs(dx) > Math.abs(dy) || this.goal.d >= this.dMin) this.goTo(this.goal.u + dx * 0.016);
    this.goal.y = clamp(this.goal.y + dy * 0.011, LOW, this.maxY);
  }

  _look(dx, dy) {
    this.rig.yaw -= dx * 0.0055;
    this.rig.pitch = clamp(this.rig.pitch - dy * 0.005, -1.25, 1.15);
  }

  _stick(dx, dy) {
    const len = Math.hypot(dx, dy), far = Math.min(1, len / STICK_PX);
    const push = far < 0.14 ? 0 : far ** 1.5; // a small push is a slow step
    if (len) this.rig.analog.set((dx / len) * push, (-dy / len) * push);
    const show = len > STICK_PX ? STICK_PX / len : 1;
    this.ui.knob.style.transform = `translate(${dx * show}px, ${dy * show}px)`;
  }

  /** In stick mode the thumb that holds Spray also aims. */
  _bindSprayButton() {
    const btn = this.ui.sprayBtn;
    let last = null;
    const mine = (e) => [...e.changedTouches].find((t) => t.identifier === last?.id);
    btn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      const t = e.changedTouches[0];
      last = { id: t.identifier, x: t.clientX, y: t.clientY };
      btn.classList.add('pressed');
      this._aimCentre();
      this._spray(true);
    }, { passive: false });
    btn.addEventListener('touchmove', (e) => {
      e.preventDefault();
      const t = mine(e);
      if (!t) return;
      this._look(t.clientX - last.x, t.clientY - last.y);
      last.x = t.clientX; last.y = t.clientY;
    }, { passive: false });
    for (const type of ['touchend', 'touchcancel']) btn.addEventListener(type, (e) => {
      if (!mine(e)) return;
      last = null;
      btn.classList.remove('pressed');
      this._spray(false);
    });
  }

  /* ---------- the small map ---------- */

  _bindMap() {
    const map = this.ui.map;
    const go = (e) => {
      e.preventDefault();
      if (!this.onPath) return;
      const t = e.targetTouches[0], r = map.getBoundingClientRect(), s = this._mapScale(r.width);
      const u = this.outline.nearest((t.clientX - r.left - r.width / 2) / s, (t.clientY - r.top - r.height / 2) / s).u;
      if (e.type === 'touchstart') this.goal.d = this.homeD;
      this.goTo(u);
    };
    map.addEventListener('touchstart', go, { passive: false });
    map.addEventListener('touchmove', go, { passive: false });
  }

  _mapScale(px) { return (px / 2 - 15) / (this.size + 0.6); }

  _drawShape() {
    const map = this.ui.map, px = map.width, s = this._mapScale(px / 2) * 2;
    const c = this.shapeCanvas ??= document.createElement('canvas');
    c.width = c.height = px;
    const g = c.getContext('2d');
    g.fillStyle = '#9fc4dc';
    for (const [x, z] of this.shape) g.fillRect(px / 2 + x * s - 2, px / 2 + z * s - 2, 4, 4);
    this.shape = null;
  }

  _drawMap() {
    const map = this.ui.map, px = map.width, g = map.getContext('2d'), mid = px / 2, s = this._mapScale(px / 2) * 2;
    const ring = (this.flat ? this.size * 0.7 : 0) + 20 / s;
    g.clearRect(0, 0, px, px);
    g.drawImage(this.shapeCanvas, 0, 0);
    g.fillStyle = 'rgba(255,255,255,0.55)';
    for (let i = 0; i < 8; i++) {
      const p = this.outline.at((i / 8) * this.outline.length, ring);
      g.beginPath(); g.arc(mid + p.x * s, mid + p.z * s, 5, 0, TAU); g.fill();
    }
    // You: an arrow that points the way you look.
    const at = this.outline.at(this.now.u, ring);
    g.save();
    g.translate(mid + at.x * s, mid + at.z * s);
    g.rotate(-this.rig.yaw);
    g.beginPath(); g.moveTo(0, -17); g.lineTo(13, 12); g.lineTo(0, 5); g.lineTo(-13, 12); g.closePath();
    g.fillStyle = '#ffc04d'; g.strokeStyle = '#0b1622'; g.lineWidth = 3; g.stroke(); g.fill();
    g.restore();
  }
}

const wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const _p = new THREE.Vector3(), _q = new THREE.Vector3(), _n = new THREE.Vector3();
const _near = { point: new THREE.Vector3(), distance: 0, faceIndex: -1 };
