/**
 * Procedural Web Audio API Sound Engine for Hyperrealistic Power Washing
 * Zero external audio assets needed; initializes cleanly on first user interaction.
 */
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.initialized = false;
    this.nodes = {};
    // The surf and the motor never stop by themselves, so go quiet while the game is in the background.
    document.addEventListener('visibilitychange', () => {
      if (!this.ctx || this.ctx.state === 'closed') return;
      (document.hidden ? this.ctx.suspend() : this.ctx.resume()).catch(() => {});
    });
  }

  ensureInit() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.initialized = true;

    const master = this.ctx.createGain();
    master.gain.value = this.muted ? 0 : 0.72;
    master.connect(this.ctx.destination);
    this.nodes.master = master;

    // Generate 2-second seamless white + pink noise buffer
    const sr = this.ctx.sampleRate;
    const len = sr * 2;
    const noiseBuf = this.ctx.createBuffer(1, len, sr);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    // 1. Primary pressurized spray hiss
    const spraySrc = this.ctx.createBufferSource();
    spraySrc.buffer = noiseBuf;
    spraySrc.loop = true;

    const sprayFilter = this.ctx.createBiquadFilter();
    sprayFilter.type = 'bandpass';
    sprayFilter.frequency.value = 1800;
    sprayFilter.Q.value = 0.75;

    const sprayHighShelf = this.ctx.createBiquadFilter();
    sprayHighShelf.type = 'highshelf';
    sprayHighShelf.frequency.value = 4200;
    sprayHighShelf.gain.value = 4;

    const sprayGain = this.ctx.createGain();
    sprayGain.gain.value = 0.0001;

    spraySrc.connect(sprayFilter);
    sprayFilter.connect(sprayHighShelf);
    sprayHighShelf.connect(sprayGain);
    sprayGain.connect(master);
    spraySrc.start();

    // 2. Surface impact splash & material body thrum
    const impactSrc = this.ctx.createBufferSource();
    impactSrc.buffer = noiseBuf;
    impactSrc.loop = true;

    const impactFilter = this.ctx.createBiquadFilter();
    impactFilter.type = 'bandpass';
    impactFilter.frequency.value = 520;
    impactFilter.Q.value = 1.6;

    const impactGain = this.ctx.createGain();
    impactGain.gain.value = 0.0001;

    impactSrc.connect(impactFilter);
    impactFilter.connect(impactGain);
    impactGain.connect(master);
    impactSrc.start();

    // 3. Active dirt-stripping crisp gritty micro-crackle
    const scrubSrc = this.ctx.createBufferSource();
    scrubSrc.buffer = noiseBuf;
    scrubSrc.loop = true;

    const scrubFilter = this.ctx.createBiquadFilter();
    scrubFilter.type = 'highpass';
    scrubFilter.frequency.value = 3400;

    const scrubGain = this.ctx.createGain();
    scrubGain.gain.value = 0.0001;

    scrubSrc.connect(scrubFilter);
    scrubFilter.connect(scrubGain);
    scrubGain.connect(master);
    scrubSrc.start();

    // 4. Subtle distant pressure-washer motor & triplex pump throb
    const motorOsc = this.ctx.createOscillator();
    motorOsc.type = 'sawtooth';
    motorOsc.frequency.value = 54;

    const motorFilter = this.ctx.createBiquadFilter();
    motorFilter.type = 'lowpass';
    motorFilter.frequency.value = 140;

    const motorGain = this.ctx.createGain();
    motorGain.gain.value = 0.018;

    motorOsc.connect(motorFilter);
    motorFilter.connect(motorGain);
    motorGain.connect(master);
    motorOsc.start();

    // 5. Rotary turbo nozzle LFO (28 Hz hydraulic pulse!)
    const turboLfo = this.ctx.createOscillator();
    turboLfo.frequency.value = 27;
    const turboDepth = this.ctx.createGain();
    turboDepth.gain.value = 0;
    turboLfo.connect(turboDepth);
    turboDepth.connect(sprayFilter.frequency);
    turboLfo.start();

    // 6. Ambient Harbor Surf Waves (gentle coastal water lapping against the pier!)
    const surfSrc = this.ctx.createBufferSource();
    surfSrc.buffer = noiseBuf;
    surfSrc.loop = true;

    const surfFilter = this.ctx.createBiquadFilter();
    surfFilter.type = 'lowpass';
    surfFilter.frequency.value = 340;

    const surfGain = this.ctx.createGain();
    surfGain.gain.value = 0.028;

    const surfLfo = this.ctx.createOscillator();
    surfLfo.frequency.value = 0.14; // Calm 7-second harbor swell cycle
    const surfLfoDepth = this.ctx.createGain();
    surfLfoDepth.gain.value = 0.018;
    surfLfo.connect(surfLfoDepth);
    surfLfoDepth.connect(surfGain.gain);
    surfLfo.start();

    surfSrc.connect(surfFilter);
    surfFilter.connect(surfGain);
    surfGain.connect(master);
    surfSrc.start();

    this.gullCooldown = 9.0;
    this.popCooldown = 0;

    this.nodes = {
      master,
      sprayFilter,
      sprayGain,
      impactFilter,
      impactGain,
      scrubGain,
      motorOsc,
      motorGain,
      turboDepth,
      surfGain
    };
  }

  playBarnaclePop() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    const base = 1400 + Math.random() * 900;
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.028);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
    osc.connect(gain);
    gain.connect(this.nodes.master);
    osc.start(now);
    osc.stop(now + 0.036);
  }

  playDistantSeagull() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    // Two soft distant gull cry harmonics
    for (let k = 0; k < 2; k++) {
      const t = now + k * 0.42;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1650 + k * 140, t);
      osc.frequency.exponentialRampToValueAtTime(2150, t + 0.12);
      osc.frequency.exponentialRampToValueAtTime(1320, t + 0.34);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.018, t + 0.07);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
      osc.connect(gain);
      gain.connect(this.nodes.master);
      osc.start(t);
      osc.stop(t + 0.38);
    }
  }

  tickAmbient(dt, poppingBarnacles = false) {
    if (!this.initialized || !this.ctx || this.muted) return;
    this.gullCooldown -= dt;
    if (this.gullCooldown <= 0) {
      this.gullCooldown = 16 + Math.random() * 18;
      this.playDistantSeagull();
    }
    if (poppingBarnacles) {
      this.popCooldown -= dt;
      if (this.popCooldown <= 0) {
        this.popCooldown = 0.09 + Math.random() * 0.14;
        this.playBarnaclePop();
      }
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.nodes.master && this.ctx) {
      this.nodes.master.gain.setTargetAtTime(muted ? 0 : 0.72, this.ctx.currentTime, 0.03);
    }
  }

  updateSpray({ isSpraying, nozzle, washer, hitDist, maxRange, materialType, strippingDirt, timeScale = 1.0 }) {
    if (!this.initialized || !this.ctx) return;
    const now = this.ctx.currentTime;

    const psiNorm = Math.min(1.6, washer.psi / 2200);
    const hasHit = hitDist !== null && hitDist <= maxRange;
    const prox = hasHit ? Math.max(0.25, 1.0 - hitDist / (maxRange * 1.15)) : 0;
    const pitchScale = timeScale === 0 ? 0.001 : Math.max(0.35, Math.min(1.75, Math.pow(timeScale, 0.52)));

    if (isSpraying && timeScale > 0.001) {
      const targetSprayGain = (0.16 + 0.09 * psiNorm) * (nozzle.isSoap ? 0.7 : 1.0);
      this.nodes.sprayGain.gain.setTargetAtTime(targetSprayGain, now, 0.035);
      this.nodes.sprayFilter.frequency.setTargetAtTime(nozzle.pitchHz * (0.9 + 0.25 * psiNorm) * pitchScale, now, 0.04);

      // Rotary turbo rhythmic pressure modulation scales with simulation speed
      this.nodes.turboDepth.gain.setTargetAtTime(nozzle.isTurbo ? 680 * pitchScale : 0, now, 0.04);

      // Motor loads up slightly when trigger is pulled
      this.nodes.motorOsc.frequency.setTargetAtTime((56 + psiNorm * 16) * pitchScale, now, 0.08);
      this.nodes.motorGain.gain.setTargetAtTime(0.042, now, 0.06);

      // Surface impact sound varies authentically by material!
      if (hasHit) {
        let freq = 480;
        let q = 1.4;
        if (materialType === 'fiberglass') { freq = 340; q = 2.1; } // hollow fiberglass hull resonance!
        else if (materialType === 'metal') { freq = 920; q = 3.2; } // metallic ring-hiss
        else if (materialType === 'wood') { freq = 420; q = 1.5; }
        else if (materialType === 'concrete') { freq = 660; q = 0.9; }

        this.nodes.impactFilter.frequency.setTargetAtTime(freq * pitchScale, now, 0.03);
        this.nodes.impactFilter.Q.setTargetAtTime(q, now, 0.03);
        this.nodes.impactGain.gain.setTargetAtTime((0.18 + 0.14 * prox) * psiNorm, now, 0.03);
      } else {
        this.nodes.impactGain.gain.setTargetAtTime(0.0001, now, 0.05);
      }

      // Crisp scrubbing crackle when stripping dirt
      this.nodes.scrubGain.gain.setTargetAtTime(strippingDirt && hasHit && !nozzle.isSoap ? 0.085 * prox : 0.0001, now, 0.04);
    } else {
      this.nodes.sprayGain.gain.setTargetAtTime(0.0001, now, 0.05);
      this.nodes.impactGain.gain.setTargetAtTime(0.0001, now, 0.05);
      this.nodes.scrubGain.gain.setTargetAtTime(0.0001, now, 0.05);
      this.nodes.turboDepth.gain.setTargetAtTime(0, now, 0.04);
      this.nodes.motorOsc.frequency.setTargetAtTime(48 * Math.max(0.35, pitchScale), now, 0.15);
      this.nodes.motorGain.gain.setTargetAtTime(timeScale === 0 ? 0.0001 : 0.015, now, 0.15);
    }
  }

  // Iconic PowerWash-style crystalline harmonic DING! when a surface finishes
  playPartDing() {
    this.ensureInit();
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const notes = [880, 1318.5, 1760]; // A5, E6, A6 sparkling chord
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.045);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.045);
      gain.gain.exponentialRampToValueAtTime(0.18 / (idx + 1), now + idx * 0.045 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.045 + 0.78);
      osc.connect(gain);
      gain.connect(this.nodes.master);
      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 0.82);
    });
  }

  playClumpPop() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    const startFreq = 260 + Math.random() * 140;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.048);
    gain.gain.setValueAtTime(0.065, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.052);
    osc.connect(gain);
    gain.connect(this.nodes.master);
    osc.start(now);
    osc.stop(now + 0.056);
  }

  playSurpriseChime() {
    this.ensureInit();
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const notes = [659.25, 880, 1174.66, 1567.98]; // E5 -> A5 -> D6 -> G6 sparkling treasure arpeggio
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.06;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.16 / (1 + idx * 0.25), t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
      osc.connect(gain);
      gain.connect(this.nodes.master);
      osc.start(t);
      osc.stop(t + 0.58);
    });
  }

  playJobCompleteFanfare() {
    this.ensureInit();
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    chord.forEach((freq, idx) => {
      const t = now + idx * 0.075;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.14, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);
      osc.connect(gain);
      gain.connect(this.nodes.master);
      osc.start(t);
      osc.stop(t + 1.2);
    });
  }

  playCashSound() {
    this.ensureInit();
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    [1174.66, 1567.98].forEach((freq, idx) => {
      const t = now + idx * 0.06;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      osc.connect(gain);
      gain.connect(this.nodes.master);
      osc.start(t);
      osc.stop(t + 0.38);
    });
  }

  playNozzleClick() {
    this.ensureInit();
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.045);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(this.nodes.master);
    osc.start(now);
    osc.stop(now + 0.06);
  }
}
