import * as THREE from 'three';
import { WASHERS, UPGRADES, NOZZLES, NOZZLE_ORDER, JOBS, loadProgress, saveProgress } from './config/gameData.js';
import { DirtSimulation } from './engine/DirtSimulation.js';
import { WaterSystem } from './engine/WaterSystem.js';
import { DryDockEnvironment } from './engine/Environment.js';
import { LanceRig } from './engine/LanceRig.js';
import { JobManager } from './engine/JobManager.js';
import { CameraRig } from './engine/CameraRig.js';
import { AudioEngine } from './engine/AudioEngine.js';
import { DebugHUD } from './engine/DebugHUD.js';

/**
 * HydroBlast — Marine Dry-Dock Power Washing Simulator
 * Main application bootstrap, game loop, economy, FPS profiler, time-scale, and HUD orchestration.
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

    this.sharedUniforms = {
      uTime: { value: 0 },
      uDirtVision: { value: 0 }
    };

    this._initRendererAndScene();
    this._initSystems();
    this._initDialogFallbacks();
    this._initUI();
    this._bindInputs();

    this.loadJobByIndex(0).then(() => {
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

  getUnlockedNozzles() {
    const unlocked = new Set(this.activeWasher.unlocksNozzles);
    // Keep any nozzle unlocked by any owned washer
    for (const wid of this.progress.ownedWashers) {
      const w = WASHERS.find((x) => x.id === wid);
      if (w) w.unlocksNozzles.forEach((n) => unlocked.add(n));
    }
    if (this.progress.ownedUpgrades.includes('turbo_nozzle')) unlocked.add('turbo');
    if (this.progress.ownedUpgrades.includes('foam_cannon')) unlocked.add('soap');
    return unlocked;
  }

  _initRendererAndScene() {
    this.container = document.getElementById('canvas-container');
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.08, 420);

    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  _initSystems() {
    const sunDir = new THREE.Vector3(0.58, 0.64, 0.50).normalize();
    this.waterSystem = new WaterSystem(this.scene, sunDir);
    this.environment = new DryDockEnvironment(this.scene, this.renderer, this.waterSystem);
    this.dirtSim = new DirtSimulation(this.renderer);
    this.jobManager = new JobManager(this.scene, this.dirtSim, this.sharedUniforms);
    this.lanceRig = new LanceRig(this.scene);
    this.cameraRig = new CameraRig(this.camera, this.renderer.domElement);
    this.audio = new AudioEngine();
    this.debugHUD = new DebugHUD((scale) => {
      this.timeScale = scale;
    });
    this.raycaster = new THREE.Raycaster();
    this.clock = new THREE.Clock();

    this.lanceRig.setWasherStyle(this.activeWasher, this.hasExtension);
    this.lanceRig.setNozzleStyle(this.activeNozzle, this.isVerticalFan);
    this.environment.setWasherColor(this.activeWasher.bodyColor);
  }

  /**
   * Modern Web Guidance fallback for browsers without native <dialog closedby="any">
   */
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
      toastStack: document.getElementById('toast-stack'),
      loadingVeil: document.getElementById('loading-veil'),
      loadingText: document.getElementById('loading-text'),
      fpsBtn: document.getElementById('btn-fps'),
      fpsBtnLabel: document.getElementById('fps-btn-label'),
      muteBtn: document.getElementById('btn-mute'),
      muteIcon: document.getElementById('mute-icon'),
      shopDialog: document.getElementById('shop-dialog'),
      shopWashers: document.getElementById('shop-washers'),
      shopUpgrades: document.getElementById('shop-upgrades'),
      jobsDialog: document.getElementById('jobs-dialog'),
      jobsList: document.getElementById('jobs-list'),
      completeDialog: document.getElementById('complete-dialog'),
      completeTitle: document.getElementById('complete-title'),
      completeDesc: document.getElementById('complete-desc'),
      completePayout: document.getElementById('complete-payout')
    };

    document.getElementById('btn-shop').addEventListener('click', () => this.openShop());
    document.getElementById('btn-jobs').addEventListener('click', () => this.openJobs());
    document.getElementById('btn-vision').addEventListener('click', () => this.triggerDirtVision());
    this.ui.orientBtn.addEventListener('click', () => this.toggleFanOrientation());
    this.ui.fpsBtn.addEventListener('click', () => this.cameraRig.requestFPSLock());
    this.ui.muteBtn.addEventListener('click', () => this.toggleMute());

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
      this.ui.fpsBtnLabel.textContent = locked ? 'Exit FPS' : 'FPS Aim';
      if (locked) {
        this.ui.reticle.style.left = '50%';
        this.ui.reticle.style.top = '50%';
      }
    };

    // Reset returnValue on dialog close per Modern Web Guidance
    for (const d of [this.ui.shopDialog, this.ui.jobsDialog, this.ui.completeDialog]) {
      d.addEventListener('close', () => {
        d.returnValue = '';
      });
    }

    this._renderBankAndRig();
    this._renderNozzleRack();
    this._updateReticleShape();
  }

  _bindInputs() {
    const dom = this.renderer.domElement;

    // Unlock Web Audio cleanly on iOS Safari touch gestures
    const unlockAudio = () => this.audio.ensureInit();
    window.addEventListener('touchstart', unlockAudio, { passive: true, once: true });

    // Wire iPhone multi-touch spray & fingertip reticle tracking
    this.cameraRig.onTouchSpray = (active) => {
      if (this._isAnyDialogOpen()) {
        this.isSpraying = false;
        this.ui.reticle.classList.remove('spraying');
        return;
      }
      if (active) this.audio.ensureInit();
      this.isSpraying = active;
      this.ui.reticle.classList.toggle('spraying', active);
    };
    this.cameraRig.onTouchReticle = (x, y) => {
      this.ui.reticle.style.left = `${x}px`;
      this.ui.reticle.style.top = `${y}px`;
    };

    // Wire translucent mobile D-Pad, elevation, AND camera pitch tilt buttons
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
      pitchResetBtn.addEventListener('click', () => {
        this.cameraRig.resetPitch();
      });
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

    dom.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return;
      if (e.button === 0 && !this._isAnyDialogOpen()) {
        this.audio.ensureInit();
        this.isSpraying = true;
        this.ui.reticle.classList.add('spraying');
      }
    });

    window.addEventListener('pointerup', (e) => {
      if (e.pointerType === 'touch') return;
      if (e.button === 0) {
        this.isSpraying = false;
        this.ui.reticle.classList.remove('spraying');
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
      } else if (e.code === 'Tab') {
        e.preventDefault();
        if (!this._isAnyDialogOpen()) this.triggerDirtVision();
      } else if (e.code === 'KeyR' && !this._isAnyDialogOpen()) {
        this.toggleFanOrientation();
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

  _isAnyDialogOpen() {
    return this.ui.shopDialog.open || this.ui.jobsDialog.open || this.ui.completeDialog.open;
  }

  toggleMute() {
    this.audio.ensureInit();
    this.audio.setMuted(!this.audio.muted);
    this.ui.muteIcon.textContent = this.audio.muted ? '🔇' : '🔊';
  }

  triggerDirtVision() {
    this.dirtVisionStrength = 1.6; // Sweeps smoothly down to 0 over ~2.2 seconds
    this.audio.playNozzleClick();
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
      const span = Math.round(18 + n.fanHalfAngle * 130);
      const thick = n.isSoap ? 14 : 6;
      bar.style.width = `${this.isVerticalFan ? thick : span}px`;
      bar.style.height = `${this.isVerticalFan ? span : thick}px`;
      bar.style.borderRadius = '999px';
    }
    bar.style.borderColor = n.color;
  }

  async loadJobByIndex(index) {
    this.currentJobIndex = index;
    const job = JOBS[index];
    this.jobFinishedFlag = false;
    this.isSpraying = false;

    this.ui.loadingText.textContent = `Hauling "${job.title}" onto dry-dock stands…`;
    this.ui.loadingVeil.classList.remove('hidden');

    // Allow veil paint before heavy GPU dirt initialization
    await new Promise((r) => setTimeout(r, 40));

    try {
      await this.jobManager.loadJob(job);
      this.waterSystem.resetSlipwayWetness();
      this.cameraRig.setPose(job.cameraStart.pos, job.cameraStart.target);
      this.ui.jobTitle.textContent = job.title;
      this.ui.jobSubtitle.textContent = job.subtitle;
      this._renderPartsChecklist();
      this._updateOverallHud();
    } catch (err) {
      console.error('Failed to load job:', err);
      this.showToast('Error loading dry-dock model — retrying starter boat.', null);
    } finally {
      this.ui.loadingVeil.classList.add('hidden');
    }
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

    // Sync part rows in place without thrashing DOM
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
    const job = JOBS[this.currentJobIndex];
    const totalWeight = this.dirtSim.surfaces.reduce((acc, s) => acc + s.rewardShare, 0);
    // 55% of job payout is streamed live as you finish each part; remaining 45% is final contract completion bonus!
    const partCash = Math.max(15, Math.round((job.payout * 0.55) * (surface.rewardShare / Math.max(1, totalWeight))));
    this.progress.money += partCash;
    this.progress.totalEarned += partCash;
    saveProgress(this.progress);
    this._renderBankAndRig();

    this.audio.playPartDing();
    this.showToast(`${surface.label} Cleaned!`, partCash);

    // Check if ALL parts are now 100% clean
    if (!this.jobFinishedFlag && this.dirtSim.surfaces.every((s) => s.isCompleted)) {
      this._handleJobComplete(job);
    }
  }

  _handleJobComplete(job) {
    this.jobFinishedFlag = true;
    this.isSpraying = false;
    const bonus = Math.round(job.payout * 0.45);
    this.progress.money += bonus;
    this.progress.totalEarned += bonus;
    if (!this.progress.completedJobs.includes(job.id)) {
      this.progress.completedJobs.push(job.id);
    }
    saveProgress(this.progress);
    this._renderBankAndRig();
    this._updateOverallHud();

    this.audio.playJobCompleteFanfare();
    if (document.pointerLockElement) document.exitPointerLock();

    this.ui.completeTitle.textContent = `${job.title} — Spotless!`;
    this.ui.completeDesc.textContent = `Every square inch shines. Final completion bonus awarded (+$${bonus} bonus on top of part earnings).`;
    this.ui.completePayout.textContent = `+$${job.payout} Total`;
    setTimeout(() => {
      if (!this._isAnyDialogOpen()) this.ui.completeDialog.showModal();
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
        this.environment.setWasherColor(this.activeWasher.bodyColor);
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
    this.ui.jobsList.innerHTML = '';

    JOBS.forEach((job, idx) => {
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
            ${isCurrent ? 'Restart Job' : 'Haul Out'}
          </button>
        </div>
      `;
      card.querySelector('button').addEventListener('click', () => {
        this.ui.jobsDialog.close();
        this.loadJobByIndex(idx);
      });
      this.ui.jobsList.appendChild(card);
    });

    if (!this.ui.jobsDialog.open) this.ui.jobsDialog.showModal();
  }

  _animate() {
    requestAnimationFrame(() => this._animate());

    const rawDt = Math.min(this.clock.getDelta(), 0.05);
    const realElapsed = this.clock.elapsedTime;
    const simDt = rawDt * this.timeScale;
    this.simElapsed += simDt;

    this.sharedUniforms.uTime.value = this.simElapsed;

    if (this.dirtVisionStrength > 0) {
      this.dirtVisionStrength = Math.max(0, this.dirtVisionStrength - rawDt * 0.72);
    }
    this.sharedUniforms.uDirtVision.value = Math.min(1, this.dirtVisionStrength);

    const dialogOpen = this._isAnyDialogOpen();
    // Keep camera & lance responsive at realtime even in 0x freeze-frame or 0.1x bullet-time!
    this.cameraRig.update(rawDt, dialogOpen);
    this.environment.update(this.simElapsed);

    // Raycast from camera through reticle (center in FPS lock, cursor in Free-Aim mode)
    this.raycaster.setFromCamera(this.cameraRig.pointerNDC, this.camera);
    const rayTargets = this.environment.groundMesh
      ? [...this.jobManager.raycastTargets, this.environment.groundMesh]
      : this.jobManager.raycastTargets;

    const hits = this.raycaster.intersectObjects(rayTargets, false);
    const primaryHit = hits.length > 0 ? hits[0] : null;

    const washer = this.activeWasher;
    const nozzle = this.activeNozzle;
    const maxRange = washer.range + (this.hasExtension ? 2.2 : 0);

    // Compute world aim point for lance rig
    const aimPoint = primaryHit
      ? primaryHit.point
      : _aimFallback.copy(this.raycaster.ray.origin).addScaledVector(this.raycaster.ray.direction, 7.5);

    const activeSpraying = this.isSpraying && !dialogOpen;
    this.lanceRig.update(rawDt, this.simElapsed, this.camera, aimPoint, activeSpraying && this.timeScale > 0, washer, this.cameraRig.isMoving);

    // Compute exact spray ray from brass nozzle tip to aimed world point
    const nozzlePos = this.lanceRig.getNozzleWorldPosition(_nozzlePos);
    const sprayDir = _sprayDir.copy(aimPoint).sub(nozzlePos).normalize();

    // Build orthonormal fan axes respecting Horizontal/Vertical toggle (R key)
    const camUp = _camUp.set(0, 1, 0).applyQuaternion(this.camera.quaternion);
    const baseRight = _fanRight.crossVectors(sprayDir, camUp).normalize();
    if (baseRight.lengthSq() < 0.01) baseRight.set(1, 0, 0);
    const baseUp = _fanUp.crossVectors(baseRight, sprayDir).normalize();

    const fanRight = this.isVerticalFan ? baseUp : baseRight;
    const fanUp = this.isVerticalFan ? _negRight.copy(baseRight).negate() : baseUp;

    // Evaluate surface impact & apply GPU washing physics
    let hitInfo = null;
    let strippingDirt = false;
    let impactPsiDisplay = 0;
    let targetLabel = 'Aim at vessel — Hold Left-Click to Spray';
    let materialType = 'concrete';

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
        const pct = Math.min(100, Math.floor(surf.cleanProgress * 100));
        targetLabel = `${surf.label} (${pct}% clean)${distFromNozzle > maxRange ? ' — Move Closer!' : ''}`;
      } else {
        targetLabel = 'Dry-Dock Concrete Slipway';
      }

      if (activeSpraying && distFromNozzle <= maxRange) {
        const powerMult = washer.powerMult * (this.hasExtension ? 1.22 : 1.0);
        const standoff = 1.0 / (1.0 + 0.16 * distFromNozzle * distFromNozzle);
        const facing = Math.max(0, worldNormal.dot(_negSpray.copy(sprayDir).negate()));
        impactPsiDisplay = Math.round(washer.psi * nozzle.pressureFocus * standoff * Math.pow(facing, 0.7));

        if (surf && simDt > 0) {
          strippingDirt = !surf.isCompleted && surf.cleanProgress < 0.99;
          const job = JOBS[this.currentJobIndex];
          this.dirtSim.applySpray(
            {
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
              hardness: job.hardness,
              isSoap: nozzle.isSoap,
              isTurbo: nozzle.isTurbo,
              turboAngle: this.waterSystem.turboAngle
            },
            simDt,
            this.simElapsed
          );
        }
      }
    }

    // Step GPU water-film dripping, evaporation & round-robin cleanliness tracking
    if (simDt > 0) {
      this.dirtSim.step(simDt, (completedSurface) => this._onSurfaceCompleted(completedSurface));
    }

    // Check 25% / 50% / 75% cleaning milestones on large CC0 vessels for continuous dopamine feedback!
    const currentJob = JOBS[this.currentJobIndex];
    for (const s of this.dirtSim.surfaces) {
      if (s.updateMaterialUniforms) s.updateMaterialUniforms();
      if (!s.isCompleted && s.nextMilestone && s.cleanProgress >= s.nextMilestone && s.nextMilestone < 0.95) {
        const pctMark = Math.round(s.nextMilestone * 100);
        s.nextMilestone += 0.25;
        const milestoneCash = Math.max(12, Math.round(currentJob.payout * 0.08));
        this.progress.money += milestoneCash;
        this.progress.totalEarned += milestoneCash;
        saveProgress(this.progress);
        this._renderBankAndRig();
        this.audio.playPartDing();
        this.showToast(`${s.label} — ${pctMark}% Clean!`, milestoneCash);
      }
    }

    // Substep water particle physics smoothly when fast-forwarding (>1.5x) so droplets never tunnel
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
          dripBounds: this.jobManager.dripBounds
        });
      }
    }

    // Update procedural audio synthesis with time-scale pitch modulation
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

    // Update lightweight HUD readouts (~15Hz)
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

    // Record live FPS, 1% low, sparkline, draw calls, triangles & active particle counts
    this.debugHUD.recordFrame(rawDt, this.renderer, {
      droplets: this.waterSystem.activeDroplets || 0,
      mist: this.waterSystem.activeMist || 0
    });
  }
}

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
