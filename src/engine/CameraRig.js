import * as THREE from 'three';

// On touch screens the water lands this far above the finger, so the finger never hides it.
const TOUCH_LIFT_PX = 64;

/**
 * Dual-Mode Desktop + iPhone Touch Camera & Movement Controller:
 *  - Desktop Free-Aim (Default): Left-click sprays under cursor; Right-drag or Q/E looks;
 *    WASD walks; Space/C elevates/crouches; Scroll zooms; F toggles FPS Pointer Lock.
 *  - iPhone / Touch Web App:
 *    - 1-finger drag in Spray Mode aims & washes just above your fingertip, where you can see it!
 *    - 1-finger drag in Look Mode orbits/looks around the boat.
 *    - 2-finger drag orbits/looks anytime + 2-finger pinch zooms smoothly in/out!
 *    - On-screen D-Pad & Up/Crouch virtual buttons walk smoothly around the pier & under the keel.
 */
export class CameraRig {
  constructor(camera, domElement) {
    this.camera = camera;
    this.domElement = domElement;

    this.yaw = -0.68;
    this.pitch = -0.16;
    this.eyeHeight = 1.72;
    this.targetEyeHeight = 1.72;

    this.keys = new Set();
    this.virtualInput = {
      forward: false,
      back: false,
      left: false,
      right: false,
      up: false,
      down: false,
      pitchUp: false,
      pitchDown: false
    };

    this.isPointerLocked = false;
    this.isRightDragging = false;
    this.lastMouseX = 0;
    this.lastMouseY = 0;
    this.pointerNDC = new THREE.Vector2(0, 0);
    this.isMoving = false;
    this.analog = new THREE.Vector2(); // the thumb stick: x to the right, y forward
    this.mover = null; // TouchMoves, when the player has picked another way to get around

    // Touch state for iPhone / iPad
    this.touchMode = 'spray'; // 'spray' | 'look'
    this.activeTouches = new Map();
    this.lastPinchDist = null;
    this.lastMidX = 0;
    this.lastMidY = 0;
    this.lastSingleTouchX = 0;
    this.lastSingleTouchY = 0;
    this.onTouchSpray = null;
    this.onTouchReticle = null;

    this._bindEvents();
  }

  setVirtualInput(action, active) {
    if (action in this.virtualInput) {
      this.virtualInput[action] = Boolean(active);
    }
  }

  setTouchMode(mode) {
    this.touchMode = mode === 'look' ? 'look' : 'spray';
  }

  setPose(posArr, lookTargetArr) {
    this.poseAnim = null;
    this.camera.position.set(posArr[0], posArr[1], posArr[2]);
    this.eyeHeight = posArr[1];
    this.targetEyeHeight = posArr[1];

    const target = new THREE.Vector3(lookTargetArr[0], lookTargetArr[1], lookTargetArr[2]);
    const dir = target.sub(this.camera.position).normalize();
    this.yaw = Math.atan2(-dir.x, -dir.z);
    this.pitch = Math.asin(THREE.MathUtils.clamp(dir.y, -0.95, 0.95));
    this._applyRotation();
  }

  animateToPose(posArr, lookTargetArr, duration = 0.5) {
    const endPos = new THREE.Vector3(posArr[0], posArr[1], posArr[2]);
    const target = new THREE.Vector3(lookTargetArr[0], lookTargetArr[1], lookTargetArr[2]);
    const dir = target.sub(endPos).normalize();
    const endYaw = Math.atan2(-dir.x, -dir.z);
    const endPitch = Math.asin(THREE.MathUtils.clamp(dir.y, -0.95, 0.95));

    // Shortest angular yaw wrap
    let deltaYaw = ((endYaw - this.yaw + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (deltaYaw < -Math.PI) deltaYaw += Math.PI * 2;

    this.poseAnim = {
      t: 0,
      duration,
      startPos: this.camera.position.clone(),
      endPos,
      startYaw: this.yaw,
      endYaw: this.yaw + deltaYaw,
      startPitch: this.pitch,
      endPitch
    };
  }

  requestFPSLock() {
    if (document.pointerLockElement === this.domElement) {
      document.exitPointerLock();
    } else if (this.domElement.requestPointerLock) {
      this.domElement.requestPointerLock();
    }
  }

  _aimAboveFinger(clientX, fingerY) {
    const rect = this.domElement.getBoundingClientRect();
    const clientY = Math.max(rect.top, fingerY - TOUCH_LIFT_PX);
    this.pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    if (this.onTouchReticle) this.onTouchReticle(clientX, clientY);
  }

  _bindEvents() {
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.isRightDragging = false;
      this.activeTouches.clear();
      this.mover?.release();
      for (const k of Object.keys(this.virtualInput)) this.virtualInput[k] = false;
      if (this.onTouchSpray) this.onTouchSpray(false);
    });

    document.addEventListener('pointerlockchange', () => {
      this.isPointerLocked = document.pointerLockElement === this.domElement;
      if (this.isPointerLocked) {
        this.pointerNDC.set(0, 0);
      }
      if (this.onLockChange) this.onLockChange(this.isPointerLocked);
    });

    this.domElement.addEventListener('contextmenu', (e) => e.preventDefault());

    // Desktop mouse look (right-drag only; middle-click is reserved for fan rotate)
    this.domElement.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return;
      if (e.button === 2) {
        this.isRightDragging = true;
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
      }
    });

    window.addEventListener('pointerup', (e) => {
      if (e.pointerType === 'touch') return;
      if (e.button === 2) {
        this.isRightDragging = false;
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      if (this.isPointerLocked) {
        this.yaw -= e.movementX * 0.0022;
        this.pitch = THREE.MathUtils.clamp(this.pitch - e.movementY * 0.0022, -1.25, 1.15);
        this.pointerNDC.set(0, 0);
      } else {
        const rect = this.domElement.getBoundingClientRect();
        this.pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        if (this.isRightDragging) {
          const dx = e.clientX - this.lastMouseX;
          const dy = e.clientY - this.lastMouseY;
          this.lastMouseX = e.clientX;
          this.lastMouseY = e.clientY;
          this.yaw -= dx * 0.0046;
          this.pitch = THREE.MathUtils.clamp(this.pitch - dy * 0.0042, -1.25, 1.15);
        }
      }
    });

    // Dedicated multi-touch handler for buttery iPhone Safari gestures
    // Only fingers on the 3D view count (targetTouches): a thumb on the arrows is not half of a pinch.
    this.domElement.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (this.mover?.active) return this.mover.touchStart(e);
      for (const t of e.changedTouches) {
        this.activeTouches.set(t.identifier, { x: t.clientX, y: t.clientY });
      }
      if (this.activeTouches.size === 1) {
        const t = e.targetTouches[0];
        this.lastSingleTouchX = t.clientX;
        this.lastSingleTouchY = t.clientY;
        this.lastPinchDist = null;
        this._aimAboveFinger(t.clientX, t.clientY);
        if (this.touchMode === 'spray' && this.onTouchSpray) {
          this.onTouchSpray(true);
        }
      } else if (this.activeTouches.size >= 2) {
        // Two-finger look + pinch zoom overrides spray cleanly
        if (this.onTouchSpray) this.onTouchSpray(false);
        const t0 = e.targetTouches[0];
        const t1 = e.targetTouches[1];
        this.lastPinchDist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
        this.lastMidX = (t0.clientX + t1.clientX) * 0.5;
        this.lastMidY = (t0.clientY + t1.clientY) * 0.5;
      }
    }, { passive: false });

    this.domElement.addEventListener('touchmove', (e) => {
      e.preventDefault();
      if (this.mover?.active) return this.mover.touchMove(e);
      for (const t of e.changedTouches) {
        this.activeTouches.set(t.identifier, { x: t.clientX, y: t.clientY });
      }

      if (e.targetTouches.length === 1) {
        const t = e.targetTouches[0];
        if (this.touchMode === 'spray') {
          this._aimAboveFinger(t.clientX, t.clientY);
          if (this.onTouchSpray) this.onTouchSpray(true);
        } else {
          const dx = t.clientX - this.lastSingleTouchX;
          const dy = t.clientY - this.lastSingleTouchY;
          this.lastSingleTouchX = t.clientX;
          this.lastSingleTouchY = t.clientY;
          this.yaw -= dx * 0.0055;
          this.pitch = THREE.MathUtils.clamp(this.pitch - dy * 0.005, -1.25, 1.15);
        }
      } else if (e.targetTouches.length >= 2) {
        const t0 = e.targetTouches[0];
        const t1 = e.targetTouches[1];
        const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
        const midX = (t0.clientX + t1.clientX) * 0.5;
        const midY = (t0.clientY + t1.clientY) * 0.5;

        if (this.lastPinchDist !== null) {
          const dPinch = dist - this.lastPinchDist;
          const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
          this.camera.position.addScaledVector(forward, dPinch * 0.015);
          this.targetEyeHeight = THREE.MathUtils.clamp(this.camera.position.y, 0.55, 5.4);
          this.eyeHeight = this.targetEyeHeight;
          this._clampBounds();

          const dx = midX - this.lastMidX;
          const dy = midY - this.lastMidY;
          this.yaw -= dx * 0.0052;
          this.pitch = THREE.MathUtils.clamp(this.pitch - dy * 0.0046, -1.25, 1.15);
        }
        this.lastPinchDist = dist;
        this.lastMidX = midX;
        this.lastMidY = midY;
      }
    }, { passive: false });

    const endTouch = (e) => {
      if (this.mover?.active) return this.mover.touchEnd(e);
      for (const t of e.changedTouches) {
        this.activeTouches.delete(t.identifier);
      }
      if (e.targetTouches.length < 2) {
        this.lastPinchDist = null;
      }
      if (e.targetTouches.length === 0) {
        if (this.onTouchSpray) this.onTouchSpray(false);
      } else if (e.targetTouches.length === 1) {
        this.lastSingleTouchX = e.targetTouches[0].clientX;
        this.lastSingleTouchY = e.targetTouches[0].clientY;
      }
    };
    this.domElement.addEventListener('touchend', endTouch, { passive: true });
    this.domElement.addEventListener('touchcancel', endTouch, { passive: true });

    this.domElement.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (e.shiftKey) {
        const delta = e.deltaY || e.deltaX;
        if (delta !== 0 && this.onCycleNozzle) this.onCycleNozzle(Math.sign(delta));
        return;
      }
      _camForward.set(0, 0, -1).applyQuaternion(this.camera.quaternion);
      const step = -Math.sign(e.deltaY) * 0.48;
      this.camera.position.addScaledVector(_camForward, step);
      this.targetEyeHeight = THREE.MathUtils.clamp(this.camera.position.y, 0.55, 5.4);
      this.eyeHeight = this.targetEyeHeight;
      this._clampBounds();
    }, { passive: false });
  }

  _applyRotation() {
    _camEuler.set(this.pitch, this.yaw, 0, 'YXZ');
    this.camera.quaternion.setFromEuler(_camEuler);
  }

  _clampBounds() {
    this.camera.position.x = THREE.MathUtils.clamp(this.camera.position.x, -9.1, 9.1);
    this.camera.position.z = THREE.MathUtils.clamp(this.camera.position.z, -9.1, 9.1);
    this.camera.position.y = THREE.MathUtils.clamp(this.camera.position.y, 0.52, 5.5);
  }

  resetPitch() {
    this.pitch = 0;
    this._applyRotation();
  }

  getPitchDegrees() {
    return Math.round(THREE.MathUtils.radToDeg(this.pitch));
  }

  update(dt, paused = false) {
    if (paused) {
      this.isMoving = false;
      return;
    }

    if (this.poseAnim) {
      const a = this.poseAnim;
      a.t = Math.min(1, a.t + dt / a.duration);
      const ease = 1 - Math.pow(1 - a.t, 3);
      this.camera.position.lerpVectors(a.startPos, a.endPos, ease);
      this.yaw = THREE.MathUtils.lerp(a.startYaw, a.endYaw, ease);
      this.pitch = THREE.MathUtils.lerp(a.startPitch, a.endPitch, ease);
      this.eyeHeight = this.camera.position.y;
      this.targetEyeHeight = this.eyeHeight;
      this._applyRotation();
      if (a.t >= 1) this.poseAnim = null;
      return;
    }

    if (this.mover?.onPath) return this.mover.update(dt);

    // Optimal ergonomic keyboard camera look: Arrow Keys (←/→ yaw, ↑/↓ pitch) + Q/E & T/G aliases!
    const turnSpeed = 1.65;
    if (this.keys.has('KeyQ') || this.keys.has('ArrowLeft')) this.yaw += turnSpeed * dt;
    if (this.keys.has('KeyE') || this.keys.has('ArrowRight')) this.yaw -= turnSpeed * dt;

    const pitchSpeed = 1.35;
    if (this.keys.has('ArrowUp') || this.keys.has('KeyT') || this.keys.has('PageUp') || this.virtualInput.pitchUp) {
      this.pitch = THREE.MathUtils.clamp(this.pitch + pitchSpeed * dt, -1.25, 1.15);
    }
    if (this.keys.has('ArrowDown') || this.keys.has('KeyG') || this.keys.has('PageDown') || this.virtualInput.pitchDown) {
      this.pitch = THREE.MathUtils.clamp(this.pitch - pitchSpeed * dt, -1.25, 1.15);
    }
    if (this.keys.has('Home') || this.keys.has('KeyH')) {
      this.pitch += (0 - this.pitch) * Math.min(1, dt * 12);
    }

    this._applyRotation();

    _camForward.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    _camRight.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));

    _camMove.set(0, 0, 0);
    if (this.keys.has('KeyW') || this.virtualInput.forward) _camMove.add(_camForward);
    if (this.keys.has('KeyS') || this.virtualInput.back) _camMove.sub(_camForward);
    if (this.keys.has('KeyD') || this.virtualInput.right) _camMove.add(_camRight);
    if (this.keys.has('KeyA') || this.virtualInput.left) _camMove.sub(_camRight);

    this.isMoving = _camMove.lengthSq() > 0.001;
    if (this.isMoving) {
      _camMove.normalize();
      const speed = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') ? 2.4 : 4.2;
      this.camera.position.addScaledVector(_camMove, speed * dt);
    } else if (this.analog.lengthSq() > 0) {
      this.isMoving = true;
      this.camera.position.addScaledVector(_camForward, this.analog.y * 3.4 * dt).addScaledVector(_camRight, this.analog.x * 3.4 * dt);
    }

    if (this.keys.has('KeyC') || this.keys.has('ControlLeft') || this.virtualInput.down) {
      this.targetEyeHeight = Math.max(0.58, this.targetEyeHeight - 2.6 * dt);
    } else if (this.keys.has('Space') || this.virtualInput.up) {
      this.targetEyeHeight = Math.min(4.85, this.targetEyeHeight + 2.8 * dt);
    }

    this.eyeHeight += (this.targetEyeHeight - this.eyeHeight) * Math.min(1, dt * 11);
    this.camera.position.y = this.eyeHeight;
    this.mover?.keepOut();
    this._clampBounds();
  }
}

const _camForward = new THREE.Vector3();
const _camRight = new THREE.Vector3();
const _camMove = new THREE.Vector3();
const _camEuler = new THREE.Euler(0, 0, 0, 'YXZ');
