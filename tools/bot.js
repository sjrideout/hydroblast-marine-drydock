// A stand-in player, injected into the page by tools/clean-times.mjs.
// It looks for dirt it can see, aims at it at a human speed, and walks when a spot is done.
import * as THREE from 'three';

const AIM_SPEED = 1.9;     // metres per second along the surface
const WALK = 3.4, CLIMB = 2.4, TURN = 2.0;
const PAUSE_NEW_SPOT = 0.9; // looking around after walking somewhere new
const REACTION = 0.18;      // noticing the next dirty patch when it is not right beside the last one
const DIRTY = 0.035;
const v = () => new THREE.Vector3();

export async function setup(game) {
  const realRaf = window.requestAnimationFrame;
  const step = Object.getPrototypeOf(game)._animate;
  game._animate = () => {};
  await new Promise(r => setTimeout(r, 300));
  const render = game.renderer.render.bind(game.renderer);
  game.renderer.render = (scene, cam) => { if (scene !== game.scene) render(scene, cam); };
  game._captureHeroSnapshot = () => null;
  game._precompileSceneShaders = async () => {};
  game.environment.prewarmHDRIs = () => {};
  game._stepDynamicResolution = () => {};
  game.ui.completeDialog.showModal = game.ui.compareDialog.showModal = () => {}; // an open window stops the water
  game.showToast = () => {};
  game.debugHUD.recordFrame = () => {};
  const clock = { elapsedTime: 0, dt: 1 / 30, getDelta() { this.elapsedTime += this.dt; return this.dt; } };
  game.clock = clock;
  game.lensDroplets.update = () => {};
  const ground = game.environment.update; game.environment.update = () => {}; void ground;
  game.waterSystem.update = function (dt, t, p) { if (p.isSpraying && p.nozzle.isTurbo) this.turboAngle += dt * 34; };
  game.lanceRig._updateHoseGeometry = () => {};
  game.step = () => { window.requestAnimationFrame = () => 0; step.call(game); window.requestAnimationFrame = realRaf; };
}

function buildSamples(game) {
  const r = game.renderer, N = 32, out = [];
  const mat = new THREE.ShaderMaterial({
    uniforms: { m: { value: null }, mode: { value: 0 } }, side: THREE.DoubleSide, depthTest: false, depthWrite: false,
    vertexShader: 'uniform mat4 m; varying vec3 p; varying vec3 n; void main(){ p=(m*vec4(position,1.)).xyz; n=normalize(mat3(m)*normal); gl_Position=vec4(uv*2.-1.,0.,1.);}',
    fragmentShader: 'uniform float mode; varying vec3 p; varying vec3 n; void main(){ gl_FragColor=vec4(mode<.5?p:normalize(n),1.);}'
  });
  const rt = new THREE.WebGLRenderTarget(N, N, { type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false });
  const P = new Float32Array(N * N * 4), Q = new Float32Array(N * N * 4);
  game.dirtSim.surfaces.forEach((s, si) => {
    const read = (mode, buf) => {
      mat.uniforms.m.value = s.mesh.matrixWorld; mat.uniforms.mode.value = mode; s.uvMesh.material = mat;
      r.setRenderTarget(rt); r.setClearColor(0, 0); r.autoClear = true; r.render(s.uvScene, s.uvCamera);
      r.readRenderTargetPixels(rt, 0, 0, N, N, buf); r.setRenderTarget(null);
    };
    read(0, P); read(1, Q);
    for (let i = 0; i < N * N; i++) if (P[i * 4 + 3] > 0.5) out.push({
      s, si, grid: true, u: (i % N + 0.5) / N, w: (Math.floor(i / N) + 0.5) / N,
      p: v().fromArray(P, i * 4), n: v().fromArray(Q, i * 4), dirt: 1, crust: 0, skip: 0
    });
    // Spread by real area, which is what a player sees.
    const g = s.mesh.geometry, pos = g.attributes.position, uv = g.attributes.uv, idx = g.index;
    const tris = (idx ? idx.count : pos.count) / 3, a = v(), b = v(), c = v(), cum = new Float32Array(tris); let sum = 0;
    const at = (t, k) => idx ? idx.getX(t * 3 + k) : t * 3 + k;
    for (let t = 0; t < tris; t++) {
      a.fromBufferAttribute(pos, at(t, 0)).applyMatrix4(s.mesh.matrixWorld); b.fromBufferAttribute(pos, at(t, 1)).applyMatrix4(s.mesh.matrixWorld); c.fromBufferAttribute(pos, at(t, 2)).applyMatrix4(s.mesh.matrixWorld);
      sum += b.clone().sub(a).cross(c.clone().sub(a)).length() / 2; cum[t] = sum;
    }
    s._area = sum;
    for (let k = 0, n = Math.min(4000, Math.round(sum * 45)); k < n; k++) {
      const x = Math.random() * sum; let lo = 0, hi = tris - 1; while (lo < hi) { const m = (lo + hi) >> 1; cum[m] < x ? lo = m + 1 : hi = m; }
      let r1 = Math.random(), r2 = Math.random(); if (r1 + r2 > 1) { r1 = 1 - r1; r2 = 1 - r2; }
      const [i, j, l] = [at(lo, 0), at(lo, 1), at(lo, 2)];
      a.fromBufferAttribute(pos, i).applyMatrix4(s.mesh.matrixWorld); b.fromBufferAttribute(pos, j).applyMatrix4(s.mesh.matrixWorld); c.fromBufferAttribute(pos, l).applyMatrix4(s.mesh.matrixWorld);
      const e1 = b.sub(a), e2 = c.sub(a), n3 = e1.clone().cross(e2).normalize();
      out.push({ s, si, u: uv.getX(i) + r1 * (uv.getX(j) - uv.getX(i)) + r2 * (uv.getX(l) - uv.getX(i)), w: uv.getY(i) + r1 * (uv.getY(j) - uv.getY(i)) + r2 * (uv.getY(l) - uv.getY(i)),
        p: a.clone().addScaledVector(e1, r1).addScaledVector(e2, r2), n: n3, dirt: 1, crust: 0, skip: 0 });
    }
  });
  return out;
}

// Reads the dirt under every sample in one go.
function makeReader(game, samples) {
  const W = 160, H = Math.ceil(samples.length / W), r = game.renderer;
  const rt = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const buf = new Uint8Array(W * H * 4), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scenes = [];
  const mat = new THREE.ShaderMaterial({ uniforms: { t: { value: null } }, depthTest: false, depthWrite: false,
    vertexShader: 'attribute vec2 muv; varying vec2 q; void main(){ q=muv; gl_Position=vec4(position.xy,0.,1.); gl_PointSize=1.;}',
    fragmentShader: 'uniform sampler2D t; varying vec2 q; void main(){ gl_FragColor=vec4(texture2D(t,q).rga,1.);}' });
  game.dirtSim.surfaces.forEach((s, si) => {
    const P = [], U = [];
    samples.forEach((m, i) => { if (m.si === si) { P.push(((i % W) + .5) / W * 2 - 1, (Math.floor(i / W) + .5) / H * 2 - 1, 0); U.push(m.u, m.w); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('muv', new THREE.Float32BufferAttribute(U, 2));
    const pts = new THREE.Points(g, mat); pts.frustumCulled = false; const sc = new THREE.Scene(); sc.add(pts); scenes.push([s, sc]);
  });
  return () => {
    const ac = r.autoClear; r.autoClear = false; r.setRenderTarget(rt);
    for (const [s, sc] of scenes) { mat.uniforms.t.value = s.readRT.texture; r.render(sc, cam); }
    r.readRenderTargetPixels(rt, 0, 0, W, H, buf); r.setRenderTarget(null); r.autoClear = ac;
    for (let i = 0; i < samples.length; i++) { const m = samples[i]; if (m.barn) { m.dirt = m.barn.alive && !m.s.isCompleted ? .5 : 0; continue; } m.silt = buf[i * 4] / 255; m.crust = buf[i * 4 + 1] / 255; m.soap = buf[i * 4 + 2] / 255; m.dirt = m.s.isCompleted ? 0 : m.silt * .45 + m.crust * .55; }
  };
}

export async function play(game, { job, washer, upgrades = [], nozzle = '25', limit = 900, stand = 2.0, wideForSoft = null, foam = false, patience = 3, stay = false }) {
  const JOBS = window.__jobs;
  Object.assign(game.progress, { activeWasherId: washer, ownedWashers: [washer], ownedUpgrades: upgrades, money: 0, totalEarned: 0, completedJobs: [] });
  game.lanceRig.setWasherStyle(game.activeWasher, game.hasExtension);
  game.activeNozzleId = nozzle; game.lanceRig.setNozzleStyle(game.activeNozzle, false);
  const ig = game.dirtSim.clearHardToReachDirt; if (ig && !game._timed) { game._timed = 1; game.dirtSim.clearHardToReachDirt = function (...o) { const a = performance.now(); ig.apply(this, o); this._ms = Math.round(performance.now() - a); }; }
  await game.loadJobByIndex(JOBS.findIndex(j => j.id === job));
  const cam = game.camera, rig = game.cameraRig, rc = new THREE.Raycaster(); rc.firstHitOnly = true;
  const targets = game.jobManager.raycastTargets;
  const samples = buildSamples(game), read = makeReader(game, samples); read();
  for (const b of game.encrustation.barnacles) samples.push({ s: b.surface, p: b.pos.clone(), n: b.normal.clone(), barn: b, dirt: .5, silt: 0, crust: 0, soap: 0, skip: 0 });
  const bar0 = game.encrustation.barnacleCountAlive; let barT90 = null;
  const dir = v(), tmp = v(), side = v(), noz = v(), right = v(), UP = new THREE.Vector3(0, 1, 0);
  // How long this spot would take from here, by the game's own rules. A player walks closer when the water does nothing.
  const H = game.jobManager.currentJob.hardness, tune = { need: .24, sub: .16, rate: 2 };
  const seconds = (m, d, f) => {
    const one = id => {
      const n = window.__nozzles[id], st = game.activeWasher.powerMult * (game.hasExtension ? 1.22 : 1) * n.pressureFocus / (1 + .15 * d * d), k = n.isTurbo ? .22 : 1;
      if (m.barn) { const x = st * n.hardCut * .85; return x > tune.need ? m.barn.hp / ((x - tune.sub) * tune.rate) : 99; }
      const a = st * Math.pow(f, .7), ss = foam ? 2.6 : 1, hard = Math.max(0, a * n.hardCut * ss - window.__threshold * H / ss) * 5.0 / Math.max(H * .75, .3) * k;
      return Math.max(m.silt / (a * n.softCut * 7.0 * k / (game.jobManager.currentJob.grime || 1)), m.crust > .01 ? m.crust / Math.max(hard, 1e-4) : 0);
    };
    return one(nozzle);
  };
  const sees = (from, m, max) => {
    dir.copy(m.p).sub(from); const d = dir.length(); if (d > max) return 0; dir.divideScalar(d);
    if (dir.dot(m.n) > -.05) return 0;
    // The water leaves from the lance, a little below and to the right of the eyes.
    side.crossVectors(dir, UP).normalize(); noz.copy(from).addScaledVector(side, .3).addScaledVector(UP, -.26).addScaledVector(dir, Math.min(1.41, d - 1)).sub(m.p);
    const nd = noz.length(), f = noz.dot(m.n) / nd; if (f < .1) return 0;
    const sec = seconds(m, nd, f); m.est = sec; if (sec > patience) return 0;
    rc.set(from, dir); rc.far = d + 1; const h = rc.intersectObjects(targets, false)[0];
    return h && h.distance < d - 0.06 ? 0 : 1 / (.25 + sec);
  };
  const reach = Math.min(4.2, game.activeWasher.range);
  const pickStance = () => {
    const dirty = samples.filter(m => m.dirt > DIRTY && m.skip < 3);
    if (!dirty.length) return null;
    if (stay) return cam.position.clone(); // never walks, like a new player on the first job
    const some = dirty.length > 260 ? Array.from({ length: 260 }, () => dirty[Math.random() * dirty.length | 0]) : dirty;
    const cands = [cam.position.clone()];
    for (let i = 0; i < 46; i++) {
      const m = some[Math.random() * some.length | 0], d = stand * (0.8 + Math.random() * 0.7);
      const c = m.p.clone().addScaledVector(m.n, d).add(tmp.set(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(d * .7));
      c.x = THREE.MathUtils.clamp(c.x, -9, 9); c.z = THREE.MathUtils.clamp(c.z, -9, 9); c.y = THREE.MathUtils.clamp(c.y, .58, 4.85); cands.push(c);
    }
    let best = null, bs = 0;
    for (const c of cands) { let g = 0; for (const m of some) g += sees(c, m, reach) * m.dirt; const sc = g / (1.5 + c.distanceTo(cam.position) / WALK); if (sc > bs) { bs = sc; best = c; } }
    return best;
  };
  const turnTo = (p, dt, rate) => {
    dir.copy(p).sub(cam.position).normalize();
    const yaw = Math.atan2(-dir.x, -dir.z), pitch = THREE.MathUtils.clamp(Math.asin(dir.y), -1.25, 1.15);
    let dy = ((yaw - rig.yaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; const dp = pitch - rig.pitch;
    rig.yaw += THREE.MathUtils.clamp(dy, -rate * dt, rate * dt); rig.pitch += THREE.MathUtils.clamp(dp, -rate * dt, rate * dt);
    return Math.abs(dy) + Math.abs(dp);
  };
  const dt = 1 / 30; let t = 0, walkT = 0, next = 0, stance = null, visible = [], goal = null, goalT = 0, wait = 0, moves = 0, noStance = 0, foaming = false, foamT = 0; const most = () => Math.min(patience + 1, .4 + 2.5 * (goal?.est ?? 1)); const st8 = { goals: 0, dwell: 0, barn: 0, barnT: 0, timeouts: 0 };
  const aim = samples[0].p.clone(), marks = {};
  const frame = async spray => {
    game.isSpraying = spray; game.step(); t += dt;
    if (t >= next) { read(); next = t + .05; }
    if (barT90 === null && bar0 && game.encrustation.barnacleCountAlive <= bar0 * .1) barT90 = t;
    const pr = game.dirtSim.getOverallProgress(); for (const k of [.5, .8, .9, .95]) if (pr >= k && !marks[k]) marks[k] = Math.round(t);
  };
  while (t < limit && !game.jobFinishedFlag) {
    if (!visible.length) {
      stance = pickStance();
      if (!stance) { if (++noStance > 6) break; samples.forEach(m => m.skip = 0); continue; }
      moves++; const ty = samples.filter(m => m.dirt > DIRTY && m.skip < 3 && sees(stance, m, reach));
      if (!ty.length) { if (++noStance > 30) break; continue; } noStance = 0;
      const look = ty.reduce((a, m) => a.add(m.p), v()).divideScalar(ty.length), from = cam.position.clone(), n = Math.max(1, Math.ceil(from.distanceTo(stance) / WALK / dt));
      for (let i = 1; i <= n; i++) { cam.position.lerpVectors(from, stance, i / n); rig.eyeHeight = rig.targetEyeHeight = cam.position.y; turnTo(look, dt, TURN); await frame(false); }
      for (let w = 0; w < PAUSE_NEW_SPOT || turnTo(look, dt, TURN) > .05; w += dt) { await frame(false); if (w > 3) break; }
      walkT += n * dt + PAUSE_NEW_SPOT; visible = ty; goal = null; foaming = foam && ty.some(m => m.crust > .15); continue;
    }
    if (foam) {
      const use = foaming ? 'soap' : nozzle;
      if (use !== game.activeNozzleId) { game.activeNozzleId = use; game.lanceRig.setNozzleStyle(game.activeNozzle, false); for (let w = 0; w < .5; w += dt) await frame(false); }
    }
    if (foaming) {
      if (!goal || goal.soap > .5 || goalT > 2) {
        if (goal && goalT > 2) goal.foamed = t;
        goal = null; goalT = 0; let bd = 1e9; for (const m of visible) if (!m.barn && m.crust > .1 && m.soap < .35 && !(m.foamed > t - 30)) { const d = m.p.distanceToSquared(aim); if (d < bd) { bd = d; goal = m; } }
        if (!goal || (foamT += 0) > 1e9) { foaming = false; goal = null; continue; }
      }
      foamT += dt;
    } else if (!goal || goal.dirt <= DIRTY || goalT > most()) {
      if (goal) { st8.goals++; st8.dwell += goalT; if (goal.barn) { st8.barn++; st8.barnT += goalT; } if (goalT > most()) { goal.skip++; st8.timeouts++; } }
      const old = goal; visible = visible.filter(m => m.dirt > DIRTY && m !== (goalT > most() ? old : null));
      // Walk on once only crumbs are left here and there is more elsewhere.
      goal = null; goalT = 0; st8.vis = visible.length; let bd = 1e9; right.set(1, 0, 0).applyQuaternion(cam.quaternion);
      // Sweep across the blade of water, the way a person paints stripes, rather than along it.
      for (const m of visible) { tmp.copy(m.p).sub(aim); const w = tmp.dot(right), d = tmp.lengthSq() + 5 * w * w; if (d < bd) { bd = d; goal = m; } }
      if (!goal) { visible = []; continue; }
      if (wideForSoft) { const id = goal.crust > .06 ? nozzle : wideForSoft; if (id !== game.activeNozzleId) { game.activeNozzleId = id; game.lanceRig.setNozzleStyle(game.activeNozzle, false); } }
      if (goal.p.distanceToSquared(aim) > .2) wait = REACTION;
    }
    if (foaming || aim.distanceToSquared(goal.p) < .01) goalT += dt; // a player gives up on a spot that does not change
    if (wait > 0) wait -= dt; else { dir.copy(goal.p).sub(aim); const d = dir.length(), m = AIM_SPEED * dt; d <= m ? aim.copy(goal.p) : aim.addScaledVector(dir.divideScalar(d), m); }
    if (aim.distanceTo(cam.position) < .3) aim.copy(goal.p);
    cam.updateMatrixWorld(); tmp.copy(aim).project(cam);
    if (tmp.z > 1 || Math.abs(tmp.x) > .55 || Math.abs(tmp.y) > .55) { turnTo(goal.p, dt, TURN); rig._applyRotation(); cam.updateMatrixWorld(); tmp.copy(aim).project(cam); }
    if (tmp.z < 1) rig.pointerNDC.set(THREE.MathUtils.clamp(tmp.x, -1, 1), THREE.MathUtils.clamp(tmp.y, -1, 1));
    await frame(true);
  }
  const res = { job, washer, upgrades: upgrades.join('+'), nozzle: wideForSoft ? nozzle + '/' + wideForSoft : nozzle, done: game.jobFinishedFlag, sec: Math.round(t), pct: +(game.dirtSim.getOverallProgress() * 100).toFixed(1), marks, vis0: st8, moves, walkT: Math.round(walkT),
    barnacles: bar0, barT90: barT90 && Math.round(barT90), barLeft: game.encrustation.barnacleCountAlive, surfaces: game.dirtSim.surfaces.length, area: +game.dirtSim.surfaces.reduce((a, s) => a + s._area, 0).toFixed(1), money: game.progress.money,
    hideMs: game.dirtSim._ms, counted: game.dirtSim.surfaces.slice(0, 3).map(s => s.countedCells ? s.countedCells.reduce((a, b) => a + b, 0) : -1),
    left: game.dirtSim.surfaces.filter(s => !s.isCompleted).map(s => s.label + ' ' + Math.round(s.cleanProgress * 100)).slice(0, 5) };
  game.jobFinishedFlag = true; return res;
}
