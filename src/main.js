import * as THREE from 'three';
import { computeBoundsTree, disposeBoundsTree, acceleratedRaycast } from 'three-mesh-bvh';

THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
THREE.BufferGeometry.prototype.disposeBoundsTree = disposeBoundsTree;
THREE.Mesh.prototype.raycast = acceleratedRaycast;
import { WASHERS, UPGRADES, NOZZLES, NOZZLE_ORDER, JOBS, JOB_CATEGORIES, loadProgress, saveProgress } from './config/gameData.js';
import { DirtSimulation } from './engine/DirtSimulation.js';
import { WaterSystem } from './engine/WaterSystem.js';
import { DryDockEnvironment, LIGHTING_PRESETS } from './engine/Environment.js';
import { LanceRig } from './engine/LanceRig.js';
import { JobManager } from './engine/JobManager.js';
import { CameraRig } from './engine/CameraRig.js';
import { TouchMoves, MOVE_MODES, loadMoveMode, saveMoveMode } from './engine/TouchMoves.js';
import { AudioEngine } from './engine/AudioEngine.js';
import { DebugHUD } from './engine/DebugHUD.js';
import { LensDroplets } from './engine/LensDroplets.js';
import { EncrustationSystem } from './engine/EncrustationSystem.js';

const LIGHTING_ORDER = [
  { id: 'midday', label: '☀ Day' },
  { id: 'sunset', label: '🌅 Sunset' },
  { id: 'overcast', label: '☁ Mist' },
  { id: 'night', label: '🌙 Night' }
];

// What a new player is told, one line at a time. Each goes away once it has been done.
// The first job can be washed from one spot, so the tips about moving wait for the job after it.
const TOUCH = window.matchMedia('(pointer: coarse)').matches;
const GUIDE_KEY = 'hydroblast_guide_done';
const GUIDE = [
  { id: 'spray', text: TOUCH ? 'Drag on the dirt to wash it off.' : 'Hold the mouse button on the dirt to wash it off.' },
  { id: 'scan', text: `${TOUCH ? 'Tap' : 'Press'} Scan to light up the dirt that is left.` },
  { id: 'view', moving: true, text: `${TOUCH ? 'Tap' : 'Press'} View to move to another side.` },
  { id: 'end', moving: true, text: 'Clean every part to finish the job. Your pay buys stronger washers in the Shop.' }
];

// The upright phone view is so narrow that the boat would fill it, so it gets a taller angle.
const BASE_FOV = 58;
const MIN_SIDE_FOV = 46;
function fovFor(aspect) {
  const half = Math.tan(THREE.MathUtils.degToRad(MIN_SIDE_FOV / 2)) / aspect;
  return Math.max(BASE_FOV, THREE.MathUtils.radToDeg(2 * Math.atan(half)));
}

/**
 * HydroBlast — Marine Dry-Dock Power Washing Simulator
 * Orchestrates WebGL2 rendering, GPU washing physics, 3D barnacles/clumps/discoveries,
 * volumetric water spray, on-demand shadow caching, frustum culling, adaptive DRS (>= 45 FPS),
 * lens droplets, time-of-day lighting, Before/After snapshots, and desktop + iPhone PWA HUD.
 */
class HydroBlastGame {
  constructor() {
    this.progress = loadProgress();
    this.activeNozzleId = '25';
    this.isVerticalFan = false;
    this.isSpraying = false;
    this.dirtVisionStrength = 0;
    this.currentJobIndex = 0;
    this.jobFinishedFlag = false;
    this.lastHudSync = 0;
    this.timeScale = 1.0;
    this.simElapsed = 0;
    this.lightingIdx = 0;
    this.vantageIdx = 0;
    this.zenMode = false;

    // Flow streak bonus (1.0x -> 1.5x during smooth rhythmic washing)
    this.flowStreak = 0; // 0..1
    this.beforeSnapshotUrl = null;

    // Adaptive Dynamic Resolution Scaling (DRS) targeting >= 45 FPS
    const isMobile = window.innerWidth <= 900;
    this.basePixelRatio = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75);
    this.resScale = 1.0;
    this.drsAvgMs = 16.6;
    this.drsCooldown = 1.2;

    // Reusable zero-GC frustum culling & raycast arrays
    this._frustum = new THREE.Frustum();
    this._projScreenMatrix = new THREE.Matrix4();
    this._rayTargets = [];

    this.sharedUniforms = {
      uTime: { value: 0 },
      uDirtVision: { value: 0 }
    };

    this._initRendererAndScene();
    this._initSystems();
    this._initDialogFallbacks();
    this._initUI();
    this._bindInputs();
    this._initMoveModes();

    // Everyone else opens on the boat that follows the first job, as they always have.
    this.loadJobByIndex(JOBS.findIndex((j) => Boolean(j.isFirstJob) === this.progress.isNew)).then(() => {
      this._animate();
    });
  }

  get activeWasher() {
    return WASHERS.find((w) => w.id === this.progress.activeWasherId) || WASHERS[0];
  }

  get activeNozzle() {
    return NOZZLES[this.activeNozzleId] || NOZZLES['25'];
  }

  get hasExtension() {
    return this.progress.ownedUpgrades.includes('extension_lance');
  }

  get flowMultiplier() {
    return 1.0 + Math.round(this.flowStreak * 5) * 0.1; // 1.0x to 1.5x
  }

  getUnlockedNozzles() {
    const unlocked = new Set(this.activeWasher.unlocksNozzles);
    for (const wid of this.progress.ownedWashers) {
      const w = WASHERS.find((x) => x.id === wid);
      if (w) w.unlocksNozzles.forEach((n) => unlocked.add(n));
    }
    if (this.progress.ownedUpgrades.includes('turbo_nozzle')) unlocked.add('turbo');
    if (this.progress.ownedUpgrades.includes('foam_cannon')) unlocked.add('soap');
    return unlocked;
  }

  requestShadowUpdate() {
    if (this.renderer && this.renderer.shadowMap) {
      this.renderer.shadowMap.needsUpdate = true;
    }
  }

  _initRendererAndScene() {
    this.container = document.getElementById('canvas-container');
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(this.basePixelRatio * this.resScale);
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    // Huge GPU win: static scene shadow map only updates when job/lighting/clumps change!
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.shadowMap.needsUpdate = true;
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(fovFor(window.innerWidth / window.innerHeight), window.innerWidth / window.innerHeight, 0.08, 420);

    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.fov = fovFor(this.camera.aspect);
      this.camera.updateProjectionMatrix();
      this.renderer.setPixelRatio(this.basePixelRatio * this.resScale);
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  _initSystems() {
    const sunDir = new THREE.Vector3(0.58, 0.64, 0.50).normalize();
    this.waterSystem = new WaterSystem(this.scene, sunDir);
    this.environment = new DryDockEnvironment(this.scene, this.renderer, this.waterSystem, () => this.requestShadowUpdate());
    this.dirtSim = new DirtSimulation(this.renderer);
    this.jobManager = new JobManager(this.scene, this.dirtSim, this.sharedUniforms);
    this.encrustation = new EncrustationSystem(this.scene, () => this.requestShadowUpdate());
    this.lanceRig = new LanceRig(this.scene);
    this.cameraRig = new CameraRig(this.camera, this.renderer.domElement);
    this.audio = new AudioEngine();
    this.lensDroplets = new LensDroplets(document.getElementById('lens-fx'));
    this.debugHUD = new DebugHUD((scale) => {
      this.timeScale = scale;
    });
    this.raycaster = new THREE.Raycaster();
    this.raycaster.firstHitOnly = true;
    this.clock = new THREE.Clock();

    this.lanceRig.setWasherStyle(this.activeWasher, this.hasExtension);
    this.lanceRig.setNozzleStyle(this.activeNozzle, this.isVerticalFan);
  }

  _initDialogFallbacks() {
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
        let pressedOutside = false;
        dialog.addEventListener('pointerdown', (e) => {
          pressedOutside = outside(e, dialog);
        });
        dialog.addEventListener('pointerup', (e) => {
          if (pressedOutside && outside(e, dialog)) dialog.close();
        });
      }
    }
  }

  _initUI() {
    this.ui = {
      reticle: document.getElementById('reticle'),
      reticleBar: document.getElementById('reticle-bar'),
      jobTitle: document.getElementById('job-title'),
      jobSubtitle: document.getElementById('job-subtitle'),
      overallPct: document.getElementById('overall-pct'),
      overallBar: document.getElementById('overall-bar'),
      overallBarWrap: document.getElementById('overall-bar-wrap'),
      flowPill: document.getElementById('flow-pill'),
      discoveryPill: document.getElementById('discovery-pill'),
      partsList: document.getElementById('parts-list'),
      cashDisplay: document.getElementById('cash-display'),
      shopCash: document.getElementById('shop-cash'),
      washerName: document.getElementById('washer-name'),
      washerPsi: document.getElementById('washer-psi'),
      nozzleRack: document.getElementById('nozzle-rack'),
      targetSurfaceLabel: document.getElementById('target-surface-label'),
      impactPsiReadout: document.getElementById('impact-psi-readout'),
      impactPsiBar: document.getElementById('impact-psi-bar'),
      orientBtn: document.getElementById('btn-orient'),
      orientIcon: document.getElementById('orient-icon'),
      orientLabel: document.getElementById('orient-label'),
      guide: document.getElementById('guide'),
      guideText: document.getElementById('guide-text'),
      rangeHint: document.getElementById('range-hint'),
      toastStack: document.getElementById('toast-stack'),
      loadingVeil: document.getElementById('loading-veil'),
      loadingText: document.getElementById('loading-text'),
      fpsBtn: document.getElementById('btn-fps'),
      fpsBtnLabel: document.getElementById('fps-btn-label'),
      lightingBtnLabel: document.getElementById('lighting-btn-label'),
      muteBtn: document.getElementById('btn-mute'),
      muteIcon: document.getElementById('mute-icon'),
      shopDialog: document.getElementById('shop-dialog'),
      shopWashers: document.getElementById('shop-washers'),
      shopUpgrades: document.getElementById('shop-upgrades'),
      jobsDialog: document.getElementById('jobs-dialog'),
      jobsList: document.getElementById('jobs-list'),
      compareDialog: document.getElementById('compare-dialog'),
      compareBeforeImg: document.getElementById('compare-before-img'),
      compareAfterImg: document.getElementById('compare-after-img'),
      compareBeforeClip: document.getElementById('compare-before-clip'),
      compareDivider: document.getElementById('compare-divider'),
      compareSlider: document.getElementById('compare-slider'),
      completeDialog: document.getElementById('complete-dialog'),
      completeTitle: document.getElementById('complete-title'),
      completeDesc: document.getElementById('complete-desc'),
      completePayout: document.getElementById('complete-payout'),
      controlsDialog: document.getElementById('controls-dialog'),
      moveDialog: document.getElementById('move-dialog')
    };

    document.getElementById('btn-shop').addEventListener('click', () => this.openShop());
    document.getElementById('btn-jobs').addEventListener('click', () => this.openJobs());
    document.getElementById('btn-vision').addEventListener('click', () => this.triggerDirtVision());
    document.getElementById('btn-lighting').addEventListener('click', () => this.cycleLighting());
    document.getElementById('btn-view').addEventListener('click', () => this.cycleQuickView());
    document.getElementById('btn-zen').addEventListener('click', () => this.toggleZenMode());
    document.getElementById('btn-zen-exit').addEventListener('click', () => this.toggleZenMode(false));
    document.getElementById('btn-compare').addEventListener('click', () => this.openCompare());
    document.getElementById('btn-controls').addEventListener('click', () => this.openControls());
    this.ui.orientBtn.addEventListener('click', () => this.toggleFanOrientation());
    this.ui.fpsBtn.addEventListener('click', () => this.cameraRig.requestFPSLock());
    this.ui.muteBtn.addEventListener('click', () => this.toggleMute());

    // Collapsible top-left job checklist pill
    const jobPanel = document.getElementById('job-panel');
    const jobDetailsBtn = document.getElementById('btn-job-details');
    if (jobPanel && jobDetailsBtn) {
      jobDetailsBtn.addEventListener('click', () => {
        const isCollapsed = jobPanel.classList.toggle('collapsed');
        jobDetailsBtn.setAttribute('aria-expanded', String(!isCollapsed));
      });
    }

    // Compact More Menu popover (secondary controls)
    const moreBtn = document.getElementById('btn-more-menu');
    const moreMenu = document.getElementById('more-menu');
    const closeMoreMenu = () => {
      if (moreMenu) moreMenu.classList.add('hidden');
      if (moreBtn) moreBtn.setAttribute('aria-expanded', 'false');
    };
    if (moreBtn && moreMenu) {
      moreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = moreMenu.classList.toggle('hidden');
        moreBtn.setAttribute('aria-expanded', String(!isHidden));
      });
      moreMenu.addEventListener('click', (e) => {
        if (e.target.closest('button')) closeMoreMenu();
      });
      window.addEventListener('pointerdown', (e) => {
        if (!moreMenu.classList.contains('hidden') && !e.target.closest('#more-menu') && !e.target.closest('#btn-more-menu')) {
          closeMoreMenu();
        }
      });
    }

    // Interactive Before/After split slider
    this.ui.compareSlider.addEventListener('input', (e) => {
      const pct = Number(e.target.value);
      this.ui.compareBeforeClip.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      this.ui.compareDivider.style.left = `${pct}%`;
    });

    document.getElementById('btn-complete-compare').addEventListener('click', () => {
      this.ui.completeDialog.close();
      this.openCompare();
    });
    document.getElementById('btn-complete-shop').addEventListener('click', () => {
      this.ui.completeDialog.close();
      this.openShop();
    });
    document.getElementById('btn-complete-next').addEventListener('click', () => {
      this.ui.completeDialog.close();
      const nextIdx = (this.currentJobIndex + 1) % JOBS.length;
      this.loadJobByIndex(nextIdx);
    });

    this.cameraRig.onLockChange = (locked) => {
      this.ui.fpsBtn.classList.toggle('active', locked);
      this.ui.fpsBtnLabel.textContent = locked ? 'Exit' : 'FPS';
      if (locked) {
        this.ui.reticle.style.left = '50%';
        this.ui.reticle.style.top = '50%';
      }
    };

    for (const d of [this.ui.shopDialog, this.ui.jobsDialog, this.ui.compareDialog, this.ui.completeDialog, this.ui.controlsDialog, this.ui.moveDialog]) {
      if (!d) continue;
      d.addEventListener('close', () => {
        d.returnValue = '';
      });
    }

    this.ui.compareDialog.addEventListener('close', () => {
      if (this.payAfterCompare) this.ui.completeDialog.showModal();
      this.payAfterCompare = false;
    });

    this.ui.rangeHint.addEventListener('click', () => this._stepCloser());
    document.getElementById('guide-close').addEventListener('click', () => this._endGuide());

    this._renderBankAndRig();
    this._renderNozzleRack();
    this._updateReticleShape();
  }

  /** Touch screens have several ways to get around. The button above the left thumb switches between them. */
  _initMoveModes() {
    if (!TOUCH) return;
    const $ = (id) => document.getElementById(id);
    this.moves = new TouchMoves(
      this.cameraRig,
      { stick: $('move-stick'), knob: $('move-knob'), map: $('move-map'), sprayBtn: $('btn-hold-spray') },
      (x, y) => this._jobAt(x, y)
    );
    const list = $('move-list');
    for (const m of MOVE_MODES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'move-option';
      btn.dataset.mode = m.id;
      btn.innerHTML = `<strong>${m.name}</strong><span>${m.how}</span>`;
      btn.addEventListener('click', () => {
        this._setMoveMode(m.id);
        this.ui.moveDialog.close();
      });
      list.appendChild(btn);
    }
    $('btn-move-mode').hidden = false;
    $('btn-move-mode').addEventListener('click', () => {
      this.moves.release();
      this.ui.moveDialog.showModal();
    });
    this._setMoveMode(loadMoveMode());
  }

  _setMoveMode(id) {
    saveMoveMode(id);
    if (this.cameraRig.touchMode === 'look') document.getElementById('btn-touch-mode').click(); // only the arrows have a Look switch
    this.moves.setMode(id);
    document.body.dataset.move = id;
    document.getElementById('move-mode-name').textContent = MOVE_MODES.find((m) => m.id === id).name;
    for (const b of document.querySelectorAll('.move-option')) b.setAttribute('aria-pressed', String(b.dataset.mode === id));
  }

  /** What part of the job is at a place on the screen, if any. */
  _jobAt(x, y) {
    this.raycaster.setFromCamera(_screen.set(x, y), this.camera);
    const hit = this.raycaster.intersectObjects(this.jobManager.raycastTargets, false)[0];
    return hit && { point: hit.point, normal: hit.face.normal.clone().transformDirection(hit.object.matrixWorld) };
  }

  /** Shows the tip a new player has reached, if it fits the job they are on. */
  _showGuide() {
    try { if (localStorage.getItem(GUIDE_KEY)) this.progress.guide = -1; } catch (_) {} // closed the tips before they were part of the save
    const step = GUIDE[this.progress.guide];
    const fits = step && !(step.moving && JOBS[this.currentJobIndex].isFirstJob);
    this.ui.guide.hidden = !fits;
    if (!fits) return;
    this.ui.guideText.textContent = step.text;
    if (step.id === 'end') setTimeout(() => this._endGuide(), 7000);
  }

  /** The player did what a tip asks for. Doing it early or twice changes nothing. */
  _guideDone(id) {
    if (this.ui.guide.hidden || GUIDE[this.progress.guide]?.id !== id) return;
    this.progress.guide++;
    saveProgress(this.progress);
    this._showGuide();
  }

  _endGuide() {
    this.progress.guide = -1;
    this.ui.guide.hidden = true;
    saveProgress(this.progress);
  }

  /** Walks toward the spot that was out of reach, until the water cleans it well. */
  _stepCloser() {
    this.farUntil = 0;
    const spot = this.farSpot;
    if (!spot) return;
    if (this.moves?.onPath) return this.moves.stepCloser(spot);
    const away = this.camera.position.clone().sub(spot);
    const pos = spot.clone().add(away.setLength(Math.min(away.length(), this.maxRange * 0.7)));
    pos.y = Math.max(pos.y, 0.6);
    this.cameraRig.animateToPose(pos.toArray(), spot.toArray(), 0.5);
  }

  /** Water that hits something but cannot clean it says so, and stays up long enough to be tapped. */
  _updateRangeHint(tooFar, spot, dt) {
    this.farTime = tooFar ? (this.farTime || 0) + dt : 0;
    if (this.farTime > 0.5) {
      this.farSpot = (this.farSpot || new THREE.Vector3()).copy(spot);
      this.farUntil = this.clock.elapsedTime + 4;
    }
    const show = this.clock.elapsedTime < (this.farUntil || 0);
    if (this.ui.rangeHint.hidden === show) this.ui.rangeHint.hidden = !show;
  }

  _bindInputs() {
    const dom = this.renderer.domElement;

    const unlockAudio = () => this.audio.ensureInit();
    window.addEventListener('touchstart', unlockAudio, { passive: true, once: true });

    this.cameraRig.onTouchSpray = (active) => {
      if (this._isAnyDialogOpen()) {
        const wasSpraying = this.isSpraying;
        this.isSpraying = false;
        this.ui.reticle.classList.remove('spraying');
        if (wasSpraying) {
          this.dirtSim.flushPendingMeasurements((s) => this._onSurfaceCompleted(s));
        }
        return;
      }
      const wasSpraying = this.isSpraying;
      if (active) this.audio.ensureInit();
      this.isSpraying = active;
      this.ui.reticle.classList.toggle('spraying', active);
      if (wasSpraying && !active) {
        this.dirtSim.flushPendingMeasurements((s) => this._onSurfaceCompleted(s));
      }
    };
    this.cameraRig.onTouchReticle = (x, y) => {
      this.ui.reticle.style.left = `${x}px`;
      this.ui.reticle.style.top = `${y}px`;
    };

    for (const btn of document.querySelectorAll('[data-move]')) {
      const action = btn.dataset.move;
      const start = (e) => {
        e.preventDefault();
        this.cameraRig.setVirtualInput(action, true);
        btn.classList.add('pressed');
      };
      const stop = (e) => {
        e.preventDefault();
        this.cameraRig.setVirtualInput(action, false);
        btn.classList.remove('pressed');
      };
      btn.addEventListener('touchstart', start, { passive: false });
      btn.addEventListener('touchend', stop, { passive: false });
      btn.addEventListener('touchcancel', stop, { passive: false });
      btn.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'touch') start(e);
      });
      btn.addEventListener('pointerup', (e) => {
        if (e.pointerType !== 'touch') stop(e);
      });
      btn.addEventListener('pointerleave', () => {
        this.cameraRig.setVirtualInput(action, false);
        btn.classList.remove('pressed');
      });
    }

    const pitchResetBtn = document.getElementById('btn-pitch-reset');
    if (pitchResetBtn) {
      pitchResetBtn.addEventListener('click', () => this.cameraRig.resetPitch());
    }
    this.pitchDegEl = document.getElementById('pitch-deg');

    const touchModeBtn = document.getElementById('btn-touch-mode');
    if (touchModeBtn) {
      touchModeBtn.addEventListener('click', () => {
        const nextMode = this.cameraRig.touchMode === 'spray' ? 'look' : 'spray';
        this.cameraRig.setTouchMode(nextMode);
        touchModeBtn.textContent = nextMode === 'spray' ? '💦 Spray' : '👁 Look';
        touchModeBtn.classList.toggle('active', nextMode === 'spray');
        this.isSpraying = false;
        this.ui.reticle.classList.remove('spraying');
      });
    }

    this.cameraRig.onCycleNozzle = (dir) => {
      if (this._isAnyDialogOpen()) return;
      const unlocked = NOZZLE_ORDER.filter((id) => this.getUnlockedNozzles().has(id));
      if (unlocked.length <= 1) return;
      const curIdx = Math.max(0, unlocked.indexOf(this.activeNozzleId));
      const nextIdx = (curIdx + (dir > 0 ? 1 : -1) + unlocked.length) % unlocked.length;
      this.selectNozzle(unlocked[nextIdx]);
    };

    dom.addEventListener('mousedown', (e) => {
      if (e.button === 1) e.preventDefault();
    });

    dom.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return;
      if (e.button === 0 && !this._isAnyDialogOpen()) {
        this.audio.ensureInit();
        this.isSpraying = true;
        this.ui.reticle.classList.add('spraying');
      } else if (e.button === 1 && !this._isAnyDialogOpen()) {
        e.preventDefault();
        this._midClickStart = { x: e.clientX, y: e.clientY };
      }
    });

    window.addEventListener('pointerup', (e) => {
      if (e.pointerType === 'touch') return;
      if (e.button === 0) {
        const wasSpraying = this.isSpraying;
        this.isSpraying = false;
        this.ui.reticle.classList.remove('spraying');
        if (wasSpraying) {
          this.dirtSim.flushPendingMeasurements((s) => this._onSurfaceCompleted(s));
        }
      } else if (e.button === 1 && this._midClickStart) {
        const moved = Math.hypot(e.clientX - this._midClickStart.x, e.clientY - this._midClickStart.y);
        this._midClickStart = null;
        if (moved < 6 && !this._isAnyDialogOpen()) {
          this.toggleFanOrientation();
        }
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      if (!this.cameraRig.isPointerLocked) {
        this.ui.reticle.style.left = `${e.clientX}px`;
        this.ui.reticle.style.top = `${e.clientY}px`;
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyB') {
        e.preventDefault();
        if (this.ui.shopDialog.open) this.ui.shopDialog.close();
        else this.openShop();
      } else if (e.code === 'KeyJ') {
        e.preventDefault();
        if (this.ui.jobsDialog.open) this.ui.jobsDialog.close();
        else this.openJobs();
      } else if (e.key === '?' || e.code === 'KeyK') {
        e.preventDefault();
        if (this.ui.controlsDialog?.open) this.ui.controlsDialog.close();
        else this.openControls();
      } else if ((e.code === 'Tab' || e.code === 'KeyX') && !this._isAnyDialogOpen()) {
        e.preventDefault();
        this.triggerDirtVision();
      } else if (e.code === 'KeyR' && !this._isAnyDialogOpen()) {
        this.toggleFanOrientation();
      } else if (e.code === 'KeyL' && !this._isAnyDialogOpen()) {
        this.cycleLighting();
      } else if (e.code === 'KeyV' && !this._isAnyDialogOpen()) {
        this.cycleQuickView();
      } else if (e.code === 'KeyZ' && !this._isAnyDialogOpen()) {
        this.toggleZenMode();
      } else if (e.code === 'KeyF' && !this._isAnyDialogOpen()) {
        this.cameraRig.requestFPSLock();
      } else if (e.code === 'KeyM') {
        this.toggleMute();
      } else if (e.key >= '1' && e.key <= '6' && !this._isAnyDialogOpen()) {
        const idx = Number(e.key) - 1;
        const nid = NOZZLE_ORDER[idx];
        if (nid) this.selectNozzle(nid);
      }
    });
  }

  openControls() {
    this.isSpraying = false;
    if (document.pointerLockElement) document.exitPointerLock();
    if (this.ui.controlsDialog && !this.ui.controlsDialog.open) {
      this.ui.controlsDialog.showModal();
    }
  }

  _isAnyDialogOpen() {
    return (
      this.ui.shopDialog.open ||
      this.ui.jobsDialog.open ||
      this.ui.compareDialog.open ||
      this.ui.completeDialog.open ||
      this.ui.moveDialog.open ||
      Boolean(this.ui.controlsDialog?.open)
    );
  }

  _haptic(ms = 18) {
    if (navigator.vibrate) {
      try { navigator.vibrate(ms); } catch (_) {}
    }
  }

  toggleMute() {
    this.audio.ensureInit();
    this.audio.setMuted(!this.audio.muted);
    this.ui.muteIcon.textContent = this.audio.muted ? '🔇' : '🔊';
  }

  toggleZenMode(force) {
    this.zenMode = typeof force === 'boolean' ? force : !this.zenMode;
    document.body.classList.toggle('zen-mode', this.zenMode);
  }

  cycleLighting() {
    this.lightingIdx = (this.lightingIdx + 1) % LIGHTING_ORDER.length;
    const item = LIGHTING_ORDER[this.lightingIdx];
    this.environment.setLightingPreset(item.id);
    this.ui.lightingBtnLabel.textContent = item.label;
    this.audio.playNozzleClick();
    this.showToast(`Sky: ${LIGHTING_PRESETS[item.id].label}`, null);
  }

  cycleQuickView() {
    this._guideDone('view');
    if (this.moves?.onPath) {
      this.moves.nextSide();
      this.audio.playNozzleClick();
      return;
    }
    const job = JOBS[this.currentJobIndex];
    const baseDist = Math.hypot(job.cameraStart.pos[0], job.cameraStart.pos[2]) * 0.92;
    const targetY = job.cameraStart.target[1];
    const vantages = job.views ? [{ name: 'Hero', ...job.cameraStart }, ...job.views] : [
      { name: 'Hero',      pos: job.cameraStart.pos,                          target: job.cameraStart.target },
      { name: 'Port',      pos: [-baseDist * 0.92, targetY + 0.55, 0.3],      target: [0, targetY, 0] },
      { name: 'Stern',     pos: [0.4, targetY + 0.6, -baseDist * 0.95],       target: [0, targetY, 0] },
      { name: 'Starboard', pos: [baseDist * 0.92, targetY + 0.55, -0.3],      target: [0, targetY, 0] },
      { name: 'Under Keel',pos: [baseDist * 0.72, 0.68, baseDist * 0.35],     target: [0, Math.max(0.72, targetY * 0.7), 0] },
      { name: 'High Deck', pos: [baseDist * 0.75, targetY + 2.4, baseDist * 0.55], target: [0, targetY, 0] }
    ];
    this.vantageIdx = (this.vantageIdx + 1) % vantages.length;
    const v = vantages[this.vantageIdx];
    this.cameraRig.animateToPose(v.pos, v.target, 0.48);
    this.showToast(`View: ${v.name}`, null); // the button keeps its name, so it is always clear what it does
    this.audio.playNozzleClick();
  }

  /**
   * Renders a clean hero snapshot (without lance/hose clutter) for the Before/After comparison slider.
   * It is always as wide as the slider, so an upright phone does not cut off the top and bottom.
   */
  _captureHeroSnapshot() {
    const job = JOBS[this.currentJobIndex];
    const savedPos = this.camera.position.clone();
    const savedQuat = this.camera.quaternion.clone();
    const lanceWasVis = this.lanceRig.root.visible;
    const hoseWasVis = this.lanceRig.hoseMesh.visible;

    this.lanceRig.root.visible = false;
    this.lanceRig.hoseMesh.visible = false;
    this.camera.position.set(...job.cameraStart.pos);
    this.camera.lookAt(...job.cameraStart.target);
    const { aspect, fov } = this.camera;
    this.camera.aspect = 16 / 9;
    this.camera.fov = job.isFirstJob ? 42 : BASE_FOV;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(1280, 720, false);
    this.environment.cullWithFrustum(this._frustum, true); // show every prop, so both pictures have the same ones
    this.renderer.render(this.scene, this.camera);
    const dataUrl = this.renderer.domElement.toDataURL('image/jpeg', 0.85);

    this.camera.aspect = aspect;
    this.camera.fov = fov;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(this.basePixelRatio * this.resScale);
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    this.camera.position.copy(savedPos);
    this.camera.quaternion.copy(savedQuat);
    this.lanceRig.root.visible = lanceWasVis;
    this.lanceRig.hoseMesh.visible = hoseWasVis;
    this.renderer.render(this.scene, this.camera); // changing the size empties the screen
    return dataUrl;
  }

  openCompare(thenPay = false) {
    this.payAfterCompare = thenPay;
    // The finish comes while a finger is still spraying, and lifting it must not count as a tap outside the window.
    this.ui.compareDialog.setAttribute('closedby', thenPay ? 'closerequest' : 'any');
    document.getElementById('btn-compare-continue').hidden = !thenPay;
    this.isSpraying = false;
    if (document.pointerLockElement) document.exitPointerLock();
    const afterUrl = this._captureHeroSnapshot();
    this.ui.compareBeforeImg.src = this.beforeSnapshotUrl || afterUrl;
    this.ui.compareAfterImg.src = afterUrl;
    this.ui.compareSlider.value = '50';
    this.ui.compareBeforeClip.style.clipPath = 'inset(0 50% 0 0)';
    this.ui.compareDivider.style.left = '50%';
    if (!this.ui.compareDialog.open) this.ui.compareDialog.showModal();
  }

  triggerDirtVision() {
    this._guideDone('scan');
    this.dirtVisionStrength = 1.9;
    this.audio.playNozzleClick();

    // Smart Last-12% Helper: tell the player which exact part still has unwashed grime!
    const remaining = this.dirtSim.surfaces.filter((s) => !s.isCompleted);
    if (remaining.length > 0 && this.dirtSim.getOverallProgress() >= 0.85) {
      remaining.sort((a, b) => a.cleanProgress - b.cleanProgress);
      const dirty = remaining[0];
      const leftPct = Math.max(1, Math.round((1 - dirty.cleanProgress) * 100));
      this.showToast(`Grime remaining on ${dirty.label} (~${leftPct}% left)`, null);
    }
  }

  toggleFanOrientation() {
    this.isVerticalFan = !this.isVerticalFan;
    this.lanceRig.setNozzleStyle(this.activeNozzle, this.isVerticalFan);
    this.ui.orientIcon.textContent = this.isVerticalFan ? '┃' : '━';
    this.ui.orientLabel.textContent = this.isVerticalFan ? 'VERT' : 'HORIZ';
    this._updateReticleShape();
    this.audio.playNozzleClick();
  }

  selectNozzle(nozzleId) {
    const unlocked = this.getUnlockedNozzles();
    if (!unlocked.has(nozzleId)) {
      this.showToast(`Unlock ${NOZZLES[nozzleId].name} in the Shop (B)!`, null);
      return;
    }
    this.activeNozzleId = nozzleId;
    this.lanceRig.setNozzleStyle(this.activeNozzle, this.isVerticalFan);
    this._renderNozzleRack();
    this._updateReticleShape();
    this.audio.playNozzleClick();
  }

  _updateReticleShape() {
    const n = this.activeNozzle;
    const bar = this.ui.reticleBar;
    if (n.isTurbo) {
      bar.style.width = '28px';
      bar.style.height = '28px';
      bar.style.borderRadius = '50%';
    } else if (n.id === '0') {
      bar.style.width = '10px';
      bar.style.height = '10px';
      bar.style.borderRadius = '50%';
    } else {
      const span = Math.round(18 + n.fanHalfAngle * 80);
      const thick = n.isSoap ? 14 : 6;
      bar.style.width = `${this.isVerticalFan ? thick : span}px`;
      bar.style.height = `${this.isVerticalFan ? span : thick}px`;
      bar.style.borderRadius = '999px';
    }
    bar.style.borderColor = n.color;
  }

  async _precompileSceneShaders() {
    if (!this.renderer.compileAsync) return;
    const tempShown = [];
    const reveal = (obj) => {
      if (obj && obj.visible === false) {
        obj.visible = true;
        tempShown.push(obj);
      }
    };
    reveal(this.waterSystem?.jetMesh);
    reveal(this.waterSystem?.impactMesh);
    reveal(this.waterSystem?.dropletPoints);
    reveal(this.waterSystem?.mistPoints);
    reveal(this.encrustation?.debrisMesh);
    try {
      await this.renderer.compileAsync(this.scene, this.camera);
    } catch {
      // Fallback: Three.js compiles lazily on first render
    } finally {
      for (const obj of tempShown) obj.visible = false;
    }
  }

  async loadJobByIndex(index) {
    this.currentJobIndex = index;
    const job = JOBS[index];
    if (this.progress.isNew && !job.isFirstJob) {
      this.progress.isNew = false;
      saveProgress(this.progress);
    }
    this.jobFinishedFlag = false;
    this.isSpraying = false;
    this.vantageIdx = 0;
    this.flowStreak = 0;
    this.beforeSnapshotUrl = null;

    this.ui.loadingText.textContent = `Hauling "${job.title}" onto dry-dock stands…`;
    this.ui.loadingVeil.classList.remove('hidden');

    await new Promise((r) => setTimeout(r, 40));

    try {
      await this.jobManager.loadJob(job);
      try {
        this.encrustation.populateForJob(job, this.jobManager.raycastTargets);
      } catch (encErr) {
        console.warn('Encrustation setup skipped:', encErr);
      }
      this._rayTargets = this.environment.groundMesh
        ? [...this.jobManager.raycastTargets, this.environment.groundMesh]
        : [...this.jobManager.raycastTargets];

      // Build BVH trees once on load so per-frame CPU raycasts drop from O(150k tris) to O(log N)
      for (const target of this._rayTargets) {
        if (target?.geometry && !target.geometry.boundsTree && target.geometry.computeBoundsTree) {
          try {
            target.geometry.computeBoundsTree();
          } catch {
            // Non-fatal: falls back to standard raycast for this mesh
          }
        }
      }

      this.dirtSim.clearHardToReachDirt(this.jobManager.raycastTargets, job.isFirstJob ? new THREE.Vector3(...job.cameraStart.pos) : null);

      this.requestShadowUpdate();
      this.waterSystem.resetSlipwayWetness();
      this.lensDroplets.clear();
      this.cameraRig.setPose(job.cameraStart.pos, job.cameraStart.target);
      if (this.moves) {
        this.moves.range = this.activeWasher.range + (this.hasExtension ? 2.2 : 0);
        this.moves.setJob(job, this.jobManager.raycastTargets);
      }
      this.ui.jobTitle.textContent = job.title;
      this.ui.jobSubtitle.textContent = job.subtitle;
      this._renderPartsChecklist();
      this._updateOverallHud();
      this._showGuide();

      // Precompile all shaders (including hidden water jet, droplets, mist & debris) behind the veil
      await this._precompileSceneShaders();

      // Defer pristine "Before" hero snapshot & secondary HDRI PMREM warmup so veil clears immediately
      const snapJobIdx = index;
      requestAnimationFrame(() => {
        if (this.currentJobIndex === snapJobIdx && !this.beforeSnapshotUrl) {
          this.beforeSnapshotUrl = this._captureHeroSnapshot();
        }
      });
      if (!this._hdrisWarmed) {
        this._hdrisWarmed = true;
        setTimeout(() => this.environment.prewarmHDRIs(), 1500);
      }
    } catch (err) {
      console.error('Failed to load job:', err);
      this.showToast('Error loading dry-dock model — retrying.', null);
    } finally {
      this.ui.loadingVeil.classList.add('hidden');
    }
  }

  _onSurpriseFound(surprise) {
    const bonus = Math.round((surprise.bonus || 65) * this.flowMultiplier);
    this.progress.money += bonus;
    this.progress.totalEarned += bonus;
    saveProgress(this.progress);
    this._renderBankAndRig();
    this._updateOverallHud();
    this.audio.playSurpriseChime();
    this._haptic([20, 35, 25, 35, 35]);
    this.showToast(`${surprise.icon} Discovery! Uncovered ${surprise.name}`, bonus);
  }

  _renderBankAndRig() {
    const cashFmt = `$${Math.round(this.progress.money).toLocaleString()}`;
    this.ui.cashDisplay.textContent = cashFmt;
    this.ui.shopCash.textContent = cashFmt;
    const w = this.activeWasher;
    this.ui.washerName.textContent = w.name;
    this.ui.washerPsi.textContent = `${w.psi.toLocaleString()} PSI · ${w.gpm} GPM${this.hasExtension ? ' · Ext' : ''}`;
  }

  _renderNozzleRack() {
    const unlocked = this.getUnlockedNozzles();
    this.ui.nozzleRack.innerHTML = '';
    for (const id of NOZZLE_ORDER) {
      const n = NOZZLES[id];
      const isOwned = unlocked.has(id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `nozzle-btn${this.activeNozzleId === id ? ' active' : ''}`;
      btn.style.setProperty('--nozzle-color', n.color);
      btn.disabled = !isOwned;
      btn.title = isOwned ? `${n.name} — ${n.desc}` : `Locked — Upgrade in Shop (B)`;
      btn.innerHTML = `
        <span class="nozzle-swatch"></span>
        <span class="nozzle-label">${n.label}</span>
        <span class="nozzle-key">${isOwned ? n.key : '🔒'}</span>
      `;
      btn.addEventListener('click', () => this.selectNozzle(id));
      this.ui.nozzleRack.appendChild(btn);
    }
  }

  _renderPartsChecklist() {
    this.ui.partsList.innerHTML = '';
    for (const s of this.dirtSim.surfaces) {
      const row = document.createElement('div');
      row.className = `part-row${s.isCompleted ? ' done' : ''}`;
      row.dataset.partId = s.id;
      const pct = Math.min(100, Math.floor(s.cleanProgress * 100));
      row.innerHTML = `
        <span class="part-row-name">${s.isCompleted ? '✓ ' : ''}${s.label}</span>
        <span class="part-row-pct">${pct}%</span>
      `;
      this.ui.partsList.appendChild(row);
    }
  }

  _updateOverallHud() {
    const pct = Math.min(100, this.dirtSim.getOverallProgress() * 100);
    this.ui.overallPct.textContent = `${pct.toFixed(1)}%`;
    this.ui.overallBar.style.width = `${pct}%`;
    this.ui.overallBarWrap.setAttribute('aria-valuenow', String(Math.round(pct)));

    if (this.ui.flowPill) {
      const mult = this.flowMultiplier;
      this.ui.flowPill.textContent = mult > 1.05 ? `🔥 ${mult.toFixed(1)}× FLOW` : '1.0× FLOW';
      this.ui.flowPill.classList.toggle('hot', mult >= 1.2);
    }

    if (this.ui.discoveryPill && this.encrustation) {
      const total = this.encrustation.surprises.length;
      const found = this.encrustation.surprisesFound;
      this.ui.discoveryPill.hidden = total === 0;
      this.ui.discoveryPill.textContent = found >= total && total > 0 ? `✨ ${found}/${total} Relics` : `🔍 ${found}/${total} Hidden`;
      this.ui.discoveryPill.classList.toggle('all-found', total > 0 && found >= total);
    }

    const rows = this.ui.partsList.children;
    for (let i = 0; i < this.dirtSim.surfaces.length && i < rows.length; i++) {
      const s = this.dirtSim.surfaces[i];
      const row = rows[i];
      const p = Math.min(100, Math.floor(s.cleanProgress * 100));
      row.className = `part-row${s.isCompleted ? ' done' : ''}`;
      row.children[0].textContent = `${s.isCompleted ? '✓ ' : ''}${s.label}`;
      row.children[1].textContent = `${p}%`;
    }
  }

  showToast(message, cashDelta = null) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = cashDelta
      ? `<span>✨ ${message}</span><span class="toast-cash">+$${cashDelta}</span>`
      : `<span>${message}</span>`;
    this.ui.toastStack.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      el.style.opacity = '0';
      el.style.transform = 'translateY(-8px)';
      setTimeout(() => el.remove(), 360);
    }, 2600);
  }

  _onSurfaceCompleted(surface) {
    this.encrustation.clearForSurface(surface);
    const job = JOBS[this.currentJobIndex];
    const totalWeight = this.dirtSim.surfaces.reduce((acc, s) => acc + s.rewardShare, 0);
    const basePartCash = Math.max(15, Math.round((job.payout * 0.55) * (surface.rewardShare / Math.max(1, totalWeight))));
    const partCash = Math.round(basePartCash * this.flowMultiplier);
    this.progress.money += partCash;
    this.progress.totalEarned += partCash;
    saveProgress(this.progress);
    this._renderBankAndRig();

    this.audio.playPartDing();
    this._haptic([18, 40, 26]);
    this.showToast(`${surface.label} Cleaned!`, partCash);

    if (!this.jobFinishedFlag && this.dirtSim.surfaces.every((s) => s.isCompleted)) {
      this._handleJobComplete(job);
    }
  }

  _handleJobComplete(job) {
    this.jobFinishedFlag = true;
    this.isSpraying = false;
    this.encrustation.clearAllRemainingEncrustations();
    this.ui.guide.hidden = true; // a tip that was not followed comes back on the next job
    const bonus = Math.round(job.payout * 0.45 * this.flowMultiplier);
    this.progress.money += bonus;
    this.progress.totalEarned += bonus;
    if (!this.progress.completedJobs.includes(job.id)) {
      this.progress.completedJobs.push(job.id);
    }
    this.progress.isNew = false;
    saveProgress(this.progress);
    this._renderBankAndRig();
    this._updateOverallHud();

    this.audio.playJobCompleteFanfare();
    this._haptic([25, 45, 30, 45, 50]);
    if (document.pointerLockElement) document.exitPointerLock();

    this.ui.completeTitle.textContent = `${job.title} — Spotless!`;
    this.ui.completeDesc.textContent = job.isFirstJob
      ? 'Your first job is done. Next up is a whole boat.'
      : `Every square inch shines. Final completion bonus (+$${bonus}) awarded! Check Before / After to see the transformation.`;
    this.ui.completePayout.textContent = `+$${Math.round(job.payout * this.flowMultiplier).toLocaleString()} Total`;
    document.getElementById('btn-complete-shop').hidden = Boolean(job.isFirstJob); // it does not pay enough to buy anything yet
    setTimeout(() => {
      if (this._isAnyDialogOpen() || !this.jobFinishedFlag) return;
      // The first job goes straight to the picture a new player has been working toward, and the pay comes after it.
      if (job.isFirstJob) this.openCompare(true);
      else this.ui.completeDialog.showModal();
    }, 650);
  }

  openShop() {
    this.isSpraying = false;
    if (document.pointerLockElement) document.exitPointerLock();
    this._renderShopContent();
    if (!this.ui.shopDialog.open) this.ui.shopDialog.showModal();
  }

  _renderShopContent() {
    this._renderBankAndRig();
    this.ui.shopWashers.innerHTML = '';
    for (const w of WASHERS) {
      const owned = this.progress.ownedWashers.includes(w.id);
      const equipped = this.progress.activeWasherId === w.id;
      const canAfford = this.progress.money >= w.price;

      const card = document.createElement('article');
      card.className = `card-item${equipped ? ' equipped' : ''}`;
      card.innerHTML = `
        <div>
          <div class="card-top">
            <h3 class="card-title">${w.name}</h3>
            <span class="badge-pill">${w.psi.toLocaleString()} PSI</span>
          </div>
          <div class="card-sub">${w.gpm} GPM · ${w.powerMult}× Cutting Power · ${w.range}m Reach</div>
          <p class="card-desc" style="margin-top:8px">${w.tagline}</p>
        </div>
        <div class="card-footer">
          <span class="price-tag">${owned ? 'OWNED' : `$${w.price.toLocaleString()}`}</span>
          <button type="button" class="hud-btn ${equipped ? '' : owned ? 'btn-primary' : 'btn-accent'}" ${(!owned && !canAfford) || equipped ? 'disabled' : ''}>
            ${equipped ? 'Equipped' : owned ? 'Equip' : 'Buy Rig'}
          </button>
        </div>
      `;
      card.querySelector('button').addEventListener('click', () => {
        if (!owned) {
          if (this.progress.money < w.price) return;
          this.progress.money -= w.price;
          this.progress.ownedWashers.push(w.id);
          this.audio.playCashSound();
          this.showToast(`Purchased ${w.name}!`, null);
        }
        this.progress.activeWasherId = w.id;
        saveProgress(this.progress);
        this.lanceRig.setWasherStyle(this.activeWasher, this.hasExtension);
        this._renderNozzleRack();
        this._renderShopContent();
      });
      this.ui.shopWashers.appendChild(card);
    }

    this.ui.shopUpgrades.innerHTML = '';
    for (const u of UPGRADES) {
      const owned = this.progress.ownedUpgrades.includes(u.id);
      const canAfford = this.progress.money >= u.price;
      const card = document.createElement('article');
      card.className = `card-item${owned ? ' equipped' : ''}`;
      card.innerHTML = `
        <div>
          <div class="card-top">
            <h3 class="card-title">${u.name}</h3>
            <span class="badge-pill${owned ? ' done' : ''}">${owned ? 'Installed' : 'Upgrade'}</span>
          </div>
          <p class="card-desc" style="margin-top:8px">${u.description}</p>
        </div>
        <div class="card-footer">
          <span class="price-tag">${owned ? 'INSTALLED' : `$${u.price.toLocaleString()}`}</span>
          <button type="button" class="hud-btn btn-accent" ${owned || !canAfford ? 'disabled' : ''}>
            ${owned ? 'Active' : 'Purchase'}
          </button>
        </div>
      `;
      card.querySelector('button').addEventListener('click', () => {
        if (owned || this.progress.money < u.price) return;
        this.progress.money -= u.price;
        this.progress.ownedUpgrades.push(u.id);
        saveProgress(this.progress);
        this.audio.playCashSound();
        this.lanceRig.setWasherStyle(this.activeWasher, this.hasExtension);
        if (u.unlocksNozzle) this.selectNozzle(u.unlocksNozzle);
        this._renderNozzleRack();
        this._renderShopContent();
        this.showToast(`Unlocked ${u.name}!`, null);
      });
      this.ui.shopUpgrades.appendChild(card);
    }
  }

  openJobs() {
    this.isSpraying = false;
    if (document.pointerLockElement) document.exitPointerLock();
    if (!this.activeJobFilter) this.activeJobFilter = 'all';

    const filtersWrap = document.getElementById('jobs-filters');
    if (filtersWrap) {
      filtersWrap.innerHTML = '';
      for (const cat of JOB_CATEGORIES) {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.role = 'tab';
        pill.className = `filter-pill${this.activeJobFilter === cat.id ? ' active' : ''}`;
        pill.textContent = cat.label;
        pill.addEventListener('click', () => {
          this.activeJobFilter = cat.id;
          this.openJobs();
        });
        filtersWrap.appendChild(pill);
      }
    }

    this.ui.jobsList.innerHTML = '';

    JOBS.forEach((job, idx) => {
      if (this.activeJobFilter !== 'all' && job.category !== this.activeJobFilter) return;
      const isCurrent = idx === this.currentJobIndex;
      const isDone = this.progress.completedJobs.includes(job.id);
      const card = document.createElement('article');
      card.className = `card-item${isCurrent ? ' active-job' : ''}`;
      card.innerHTML = `
        <div>
          <div class="card-top">
            <h3 class="card-title">${job.title}</h3>
            <span class="badge-pill${isDone ? ' done' : ''}">${isDone ? '✓ Completed' : job.difficulty}</span>
          </div>
          <div class="card-sub">${job.subtitle} · Rec. ${job.recommendedPsi.toLocaleString()} PSI</div>
          <p class="card-desc" style="margin-top:8px">${job.description}</p>
        </div>
        <div class="card-footer">
          <span class="price-tag">$${job.payout.toLocaleString()} Payout</span>
          <button type="button" class="hud-btn ${isCurrent ? '' : 'btn-primary'}">
            ${isCurrent ? 'Restart Job' : 'Start Job'}
          </button>
        </div>
      `;
      const startBtn = card.querySelector('button');
      startBtn.addEventListener('click', () => {
        // Any job started here wipes the one in progress, so that takes a second tap.
        const done = this.dirtSim.getOverallProgress() * 100;
        if (!this.jobFinishedFlag && done >= 1 && !startBtn.dataset.asked) {
          startBtn.dataset.asked = '1';
          startBtn.textContent = `Lose ${Math.floor(done)}% progress? Tap again`;
          return;
        }
        this.ui.jobsDialog.close();
        this.loadJobByIndex(idx);
      });
      this.ui.jobsList.appendChild(card);
    });

    if (!this.ui.jobsDialog.open) this.ui.jobsDialog.showModal();
  }

  _stepDynamicResolution(rawDt) {
    // Exponential moving average of frame time; adapt render scale cleanly to hold >= 45 FPS!
    const ms = Math.min(rawDt * 1000, 80);
    this.drsAvgMs = this.drsAvgMs * 0.92 + ms * 0.08;
    this.drsCooldown -= rawDt;
    if (this.drsCooldown > 0) return;

    const avgFps = 1000 / Math.max(1, this.drsAvgMs);
    let nextScale = this.resScale;
    if (avgFps < 45.5 && this.resScale > 0.62) {
      nextScale = Math.max(0.62, Math.round((this.resScale - 0.12) * 100) / 100);
      this.drsCooldown = 1.1;
    } else if (avgFps > 55.5 && this.resScale < 1.0) {
      nextScale = Math.min(1.0, Math.round((this.resScale + 0.08) * 100) / 100);
      this.drsCooldown = 2.4;
    }

    if (nextScale !== this.resScale) {
      this.resScale = nextScale;
      this.renderer.setPixelRatio(this.basePixelRatio * this.resScale);
    }
  }

  _animate() {
    requestAnimationFrame(() => this._animate());

    const rawDt = Math.min(this.clock.getDelta(), 0.05);
    const realElapsed = this.clock.elapsedTime;
    const simDt = rawDt * this.timeScale;
    this.simElapsed += simDt;

    this._stepDynamicResolution(rawDt);
    this.sharedUniforms.uTime.value = this.simElapsed;

    if (this.dirtVisionStrength > 0) {
      this.dirtVisionStrength = Math.max(0, this.dirtVisionStrength - rawDt * 0.72);
    }
    this.sharedUniforms.uDirtVision.value = Math.min(1, this.dirtVisionStrength);

    const dialogOpen = this._isAnyDialogOpen();
    this.cameraRig.update(rawDt, dialogOpen);

    // View-frustum culling: only render & animate dry-dock props/gulls the camera can actually see!
    // On static shadow-map rebuild frames, keep all props visible so off-screen props still cast shadows.
    this.camera.updateMatrixWorld();
    this._projScreenMatrix.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse);
    this._frustum.setFromProjectionMatrix(this._projScreenMatrix);
    const culledCount = this.environment.cullWithFrustum(this._frustum, this.renderer.shadowMap.needsUpdate);

    this.environment.update(this.simElapsed);

    this.raycaster.setFromCamera(this.cameraRig.pointerNDC, this.camera);
    const hits = this.raycaster.intersectObjects(this._rayTargets, false);
    const primaryHit = hits.length > 0 ? hits[0] : null;

    const washer = this.activeWasher;
    const nozzle = this.activeNozzle;
    const maxRange = washer.range + (this.hasExtension ? 2.2 : 0);
    this.maxRange = maxRange;
    if (this.moves) this.moves.range = maxRange;

    const aimPoint = primaryHit
      ? primaryHit.point
      : _aimFallback.copy(this.raycaster.ray.origin).addScaledVector(this.raycaster.ray.direction, 7.5);

    const activeSpraying = this.isSpraying && !dialogOpen;
    this.lanceRig.update(
      rawDt,
      this.simElapsed,
      this.camera,
      aimPoint,
      activeSpraying && this.timeScale > 0,
      washer,
      this.cameraRig.isMoving,
      this.environment.getPumpOutletWorldPos()
    );

    const nozzlePos = this.lanceRig.getNozzleWorldPosition(_nozzlePos);
    const sprayDir = _sprayDir.copy(aimPoint).sub(nozzlePos).normalize();

    const camUp = _camUp.set(0, 1, 0).applyQuaternion(this.camera.quaternion);
    const baseRight = _fanRight.crossVectors(sprayDir, camUp).normalize();
    if (baseRight.lengthSq() < 0.01) baseRight.set(1, 0, 0);
    const baseUp = _fanUp.crossVectors(baseRight, sprayDir).normalize();

    const fanRight = this.isVerticalFan ? baseUp : baseRight;
    const fanUp = this.isVerticalFan ? _negRight.copy(baseRight).negate() : baseUp;

    let hitInfo = null;
    let strippingDirt = false;
    let poppingBarnacles = false;
    let canPopBarnacles = false;
    let closeSplashRate = 0;
    let tooFar = false;
    let impactPsiDisplay = 0;
    let targetLabel = 'Aim at vessel — Hold Left-Click to Spray';
    let materialType = 'concrete';
    const currentJob = JOBS[this.currentJobIndex];

    if (primaryHit) {
      const worldNormal = primaryHit.face
        ? _hitNormal.copy(primaryHit.face.normal).transformDirection(primaryHit.object.matrixWorld).normalize()
        : _hitNormal.set(0, 1, 0);

      const distFromNozzle = nozzlePos.distanceTo(primaryHit.point);
      hitInfo = {
        point: primaryHit.point,
        worldNormal,
        distance: distFromNozzle,
        object: primaryHit.object
      };

      const surf = primaryHit.object.userData?.washSurface;
      if (surf) {
        materialType = surf.materialType;
        canPopBarnacles = (surf.dirtStyle ?? 0) < 3.5; // No barnacles on trailers/cars/houses!
        const pct = Math.min(100, Math.floor(surf.cleanProgress * 100));
        targetLabel = `${surf.label} (${pct}% clean)${distFromNozzle > maxRange ? ' — Move Closer!' : ''}`;
      } else {
        targetLabel = primaryHit.object.userData.label || 'Dry-Dock Concrete Slipway';
      }

      tooFar = activeSpraying && Boolean(surf) && !surf.isCompleted && distFromNozzle > maxRange;

      if (activeSpraying && distFromNozzle <= maxRange) {
        const powerMult = washer.powerMult * (this.hasExtension ? 1.22 : 1.0);
        const standoff = 1.0 / (1.0 + 0.15 * distFromNozzle * distFromNozzle);
        const facing = Math.max(0, worldNormal.dot(_negSpray.copy(sprayDir).negate()));
        impactPsiDisplay = Math.round(washer.psi * nozzle.pressureFocus * standoff * Math.pow(facing, 0.70));

        // Close-range face-on spray splashes realistic water beads onto the camera lens!
        const distFromEyes = this.camera.position.distanceTo(primaryHit.point);
        if (distFromEyes < 2.2 && facing > 0.45) {
          closeSplashRate = (2.2 - distFromEyes) * facing * 5.2 * (washer.gpm / 1.8);
        }

        if (surf && simDt > 0) {
          strippingDirt = !surf.isCompleted && surf.cleanProgress < 0.99;
          poppingBarnacles = strippingDirt && canPopBarnacles && !nozzle.isSoap && primaryHit.point.y <= currentJob.waterlineY + 0.28;

          const sprayPayload = {
            nozzlePos,
            sprayDir,
            fanRight,
            fanUp,
            hitPoint: primaryHit.point,
            hitMesh: primaryHit.object,
            fanHalfAngle: nozzle.fanHalfAngle,
            fanThickness: nozzle.fanThickness,
            power: powerMult * nozzle.pressureFocus,
            softCut: nozzle.softCut,
            hardCut: nozzle.hardCut,
            hardness: currentJob.hardness,
            grime: currentJob.grime,
            flow: Math.sqrt(washer.gpm / 1.4),
            isSoap: nozzle.isSoap,
            isTurbo: nozzle.isTurbo,
            turboAngle: this.waterSystem.turboAngle
          };

          this.dirtSim.applySpray(sprayPayload, simDt, this.simElapsed);
          this.encrustation.applySpray(sprayPayload, simDt, {
            onBarnaclePop: () => {
              this.audio.playBarnaclePop();
              this._haptic(10);
            },
            onClumpPop: () => {
              this.audio.playClumpPop();
            },
            onSurpriseFound: (s) => this._onSurpriseFound(s)
          });
        }
      }
    }

    this._updateRangeHint(tooFar, primaryHit?.point, rawDt);
    if (strippingDirt) {
      this.washedTime = (this.washedTime || 0) + rawDt;
      if (this.washedTime > 3) this._guideDone('spray');
    }

    // Build Flow Streak multiplier while actively stripping dirt smoothly; decays gently when idle
    if (strippingDirt && activeSpraying && simDt > 0) {
      this.flowStreak = Math.min(1.0, this.flowStreak + rawDt * 0.14);
    } else {
      this.flowStreak = Math.max(0.0, this.flowStreak - rawDt * 0.09);
    }

    if (simDt > 0) {
      this.dirtSim.step(simDt, (completedSurface) => this._onSurfaceCompleted(completedSurface));
      this.encrustation.update(simDt, this.simElapsed);
    }

    for (const s of this.dirtSim.surfaces) {
      if (s.updateMaterialUniforms) s.updateMaterialUniforms();
      if (!s.isCompleted && s.nextMilestone && s.cleanProgress >= s.nextMilestone && s.nextMilestone < 0.95) {
        const pctMark = Math.round(s.nextMilestone * 100);
        s.nextMilestone += 0.25;
        const milestoneCash = Math.max(12, Math.round(currentJob.payout * 0.08 * this.flowMultiplier));
        this.progress.money += milestoneCash;
        this.progress.totalEarned += milestoneCash;
        saveProgress(this.progress);
        this._renderBankAndRig();
        this.audio.playPartDing();
        this._haptic(16);
        this.showToast(`${s.label} — ${pctMark}% Clean!`, milestoneCash);
      }
    }

    if (simDt > 0) {
      const subSteps = simDt > 0.036 ? Math.min(4, Math.ceil(simDt / 0.025)) : 1;
      const stepDt = simDt / subSteps;
      for (let k = 0; k < subSteps; k++) {
        this.waterSystem.update(stepDt, this.simElapsed, {
          isSpraying: activeSpraying,
          nozzlePos,
          sprayDir,
          fanRight,
          fanUp,
          hit: hitInfo,
          nozzle,
          washer,
          maxRange,
          strippingDirt,
          canPopBarnacles,
          waterlineY: currentJob.waterlineY,
          dripBounds: this.jobManager.dripBounds
        });
      }
    }

    // Update lens water droplets & ambient harbor audio (waves, gulls, barnacle pops)
    this.lensDroplets.update(simDt, closeSplashRate);
    this.audio.tickAmbient(rawDt, poppingBarnacles && this.timeScale > 0);
    this.audio.updateSpray({
      isSpraying: activeSpraying,
      nozzle,
      washer,
      hitDist: hitInfo ? hitInfo.distance : null,
      maxRange,
      materialType,
      strippingDirt,
      timeScale: this.timeScale
    });

    if (realElapsed - this.lastHudSync > 0.065) {
      this.lastHudSync = realElapsed;
      this.ui.targetSurfaceLabel.textContent = targetLabel;
      this.ui.impactPsiReadout.textContent = activeSpraying
        ? `${impactPsiDisplay.toLocaleString()} PSI Impact`
        : `${washer.psi.toLocaleString()} PSI Ready`;
      const barPct = Math.min(100, (impactPsiDisplay / 5800) * 100);
      this.ui.impactPsiBar.style.width = `${activeSpraying ? Math.max(4, barPct) : 0}%`;
      if (this.pitchDegEl) {
        const deg = this.cameraRig.getPitchDegrees();
        this.pitchDegEl.textContent = `${deg > 0 ? '+' : ''}${deg}°`;
      }
      this._updateOverallHud();
    }

    this.renderer.render(this.scene, this.camera);

    this.debugHUD.recordFrame(rawDt, this.renderer, {
      droplets: this.waterSystem.activeDroplets || 0,
      mist: this.waterSystem.activeMist || 0,
      culled: culledCount,
      resScale: this.resScale
    });
  }
}

const _screen = new THREE.Vector2();
const _aimFallback = new THREE.Vector3();
const _nozzlePos = new THREE.Vector3();
const _sprayDir = new THREE.Vector3();
const _camUp = new THREE.Vector3();
const _fanRight = new THREE.Vector3();
const _fanUp = new THREE.Vector3();
const _negRight = new THREE.Vector3();
const _negSpray = new THREE.Vector3();
const _hitNormal = new THREE.Vector3();

new HydroBlastGame();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
