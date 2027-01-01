import * as THREE from 'three';

const MIN_TIP_GAP = 1.0; // metres kept between the nozzle and the surface

/**
 * Multi-Tier High-Detail 3D Pressure Washer Lance Rig + Live Dynamic Catenary Hose
 * - Visually upgrades across all 4 washer tiers (HarborCraft -> HydroMax -> AquaForce -> Poseidon Dual-Barrel)
 * - Live analog PSI pressure gauge dial mounted on the gun with real animated needle
 * - Visually spinning Rotary Turbo cone head & translucent Bio-Foam soap bottle
 * - Dynamic 3D high-pressure black hose flexing from the CC0 dockside pump unit right into your gun handle!
 */
export class LanceRig {
  constructor(scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.scene.add(this.root);

    this.pivot = new THREE.Group();
    this.root.add(this.pivot);
    // The gun is modelled with its tip toward -Z, and lookAt points +Z at the target.
    this.pivot.rotation.y = Math.PI;

    // PBR Materials
    this.bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0xd97706,
      roughness: 0.30,
      metalness: 0.22,
      clearcoat: 0.55,
      clearcoatRoughness: 0.18
    });
    const darkPolymerMat = new THREE.MeshStandardMaterial({ color: 0x181e26, roughness: 0.78, metalness: 0.12 });
    const rubberGripMat = new THREE.MeshStandardMaterial({ color: 0x11151b, roughness: 0.92, metalness: 0.05 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xdde5ee, roughness: 0.18, metalness: 0.94 });
    const carbonMat = new THREE.MeshStandardMaterial({ color: 0x222933, roughness: 0.32, metalness: 0.65 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a246, roughness: 0.24, metalness: 0.92 });
    this.tipMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.30, metalness: 0.25 });

    // Sculpted ergonomic receiver body
    const upperBody = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.072, 0.26), this.bodyMat);
    upperBody.position.set(0, 0.012, 0.02);
    this.pivot.add(upperBody);

    const lowerShroud = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.044, 0.22), darkPolymerMat);
    lowerShroud.position.set(0, -0.028, 0.01);
    this.pivot.add(lowerShroud);

    // Textured ergonomic pistol grip
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.148, 0.072), rubberGripMat);
    grip.position.set(0, -0.095, 0.075);
    grip.rotation.x = 0.28;
    this.pivot.add(grip);

    // Brass swivel hose fitting at base of pistol grip
    const swivel = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.04, 14), brassMat);
    swivel.position.set(0, -0.17, 0.095);
    swivel.rotation.x = 0.28;
    this.pivot.add(swivel);

    this.hoseAnchor = new THREE.Object3D();
    this.hoseAnchor.position.set(0, -0.19, 0.102);
    this.pivot.add(this.hoseAnchor);

    // Trigger lever + safety guard
    this.trigger = new THREE.Mesh(
      new THREE.BoxGeometry(0.020, 0.062, 0.020),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 })
    );
    this.trigger.position.set(0, -0.065, -0.012);
    this.trigger.rotation.x = -0.25;
    this.pivot.add(this.trigger);

    const guard = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.007, 8, 16, Math.PI), darkPolymerMat);
    guard.position.set(0, -0.074, -0.005);
    guard.rotation.y = Math.PI / 2;
    guard.rotation.z = Math.PI;
    this.pivot.add(guard);

    // Live Analog PSI Pressure Gauge mounted right atop the receiver!
    const gaugeGroup = new THREE.Group();
    gaugeGroup.position.set(0, 0.064, -0.03);
    gaugeGroup.rotation.x = -0.45; // Angled cleanly toward the player's eyes!

    const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.027, 0.029, 0.018, 20), brassMat);
    bezel.rotation.x = Math.PI / 2;
    gaugeGroup.add(bezel);

    const dialFace = new THREE.Mesh(
      new THREE.CircleGeometry(0.023, 20),
      new THREE.MeshBasicMaterial({ color: 0xf8fafc })
    );
    dialFace.position.z = 0.0095;
    gaugeGroup.add(dialFace);

    // Red PSI danger arc + animated pressure needle
    this.needlePivot = new THREE.Group();
    this.needlePivot.position.z = 0.011;
    const needle = new THREE.Mesh(
      new THREE.BoxGeometry(0.003, 0.018, 0.002),
      new THREE.MeshBasicMaterial({ color: 0xdc2626 })
    );
    needle.position.y = 0.007;
    this.needlePivot.add(needle);
    this.needlePivot.rotation.z = 1.9; // Zero PSI rest position (left-bottom)
    gaugeGroup.add(this.needlePivot);
    this.pivot.add(gaugeGroup);

    // Primary high-pressure stainless / carbon lance barrel
    const barrelGeo = new THREE.CylinderGeometry(0.010, 0.012, 0.64, 16);
    barrelGeo.rotateX(Math.PI / 2);
    this.barrel = new THREE.Mesh(barrelGeo, steelMat);
    this.barrel.position.set(0, 0.012, -0.41);
    this.pivot.add(this.barrel);

    // Secondary under-barrel stabilizer / twin-lance tube (visible on Pro 3800 & Industrial 5200 tiers!)
    const twinGeo = new THREE.CylinderGeometry(0.0075, 0.0085, 0.56, 12);
    twinGeo.rotateX(Math.PI / 2);
    this.twinBarrel = new THREE.Mesh(twinGeo, carbonMat);
    this.twinBarrel.position.set(0, -0.016, -0.37);
    this.twinBarrel.visible = false;
    this.pivot.add(this.twinBarrel);

    // Ribbed ventilated heat-shield grip sleeve on wand
    const sleeveGeo = new THREE.CylinderGeometry(0.020, 0.020, 0.21, 16);
    sleeveGeo.rotateX(Math.PI / 2);
    this.sleeve = new THREE.Mesh(sleeveGeo, rubberGripMat);
    this.sleeve.position.set(0, 0.012, -0.25);
    this.pivot.add(this.sleeve);

    // Knurled brass quick-connect collar + collar ring
    const couplerGeo = new THREE.CylinderGeometry(0.020, 0.016, 0.052, 16);
    couplerGeo.rotateX(Math.PI / 2);
    this.coupler = new THREE.Mesh(couplerGeo, brassMat);
    this.coupler.position.set(0, 0.012, -0.72);
    this.pivot.add(this.coupler);

    // Standard colored quick-connect fan nozzle tip
    const tipGeo = new THREE.ConeGeometry(0.018, 0.046, 16);
    tipGeo.rotateX(-Math.PI / 2);
    this.tipMesh = new THREE.Mesh(tipGeo, this.tipMat);
    this.tipMesh.position.set(0, 0.012, -0.76);
    this.pivot.add(this.tipMesh);

    // Specialized Rotary Turbo Nozzle Housing (visible when Turbo nozzle is selected!)
    this.turboHead = new THREE.Group();
    this.turboHead.position.set(0, 0.012, -0.77);
    const turboShell = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.016, 0.072, 16).rotateX(Math.PI / 2),
      darkPolymerMat
    );
    const turboRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.021, 0.004, 8, 18),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0369a1, roughness: 0.25 })
    );
    turboRing.position.z = -0.028;
    this.turboSpinner = new THREE.Mesh(
      new THREE.BoxGeometry(0.028, 0.007, 0.012),
      brassMat
    );
    this.turboSpinner.position.z = -0.036;
    this.turboHead.add(turboShell, turboRing, this.turboSpinner);
    this.turboHead.visible = false;
    this.pivot.add(this.turboHead);

    // Translucent Marine Bio-Foam Cannon Bottle with glowing lavender soap level!
    this.foamAssembly = new THREE.Group();
    this.foamAssembly.position.set(0, -0.078, -0.72);
    const bottleGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.043, 0.048, 0.145, 18),
      new THREE.MeshPhysicalMaterial({
        color: 0xe9d5ff,
        roughness: 0.15,
        transmission: 0.52,
        transparent: true,
        opacity: 0.72,
        clearcoat: 1.0
      })
    );
    const soapLiquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.038, 0.043, 0.105, 16),
      new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.25, metalness: 0.05 })
    );
    soapLiquid.position.y = -0.016;
    const bottleCap = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.025, 14), brassMat);
    bottleCap.position.y = 0.082;
    this.foamAssembly.add(bottleGlass, soapLiquid, bottleCap);
    this.foamAssembly.visible = false;
    this.pivot.add(this.foamAssembly);

    // Tip marker for exact world spray origin
    this.nozzleTip = new THREE.Object3D();
    this.nozzleTip.position.set(0, 0.012, -0.79);
    this.pivot.add(this.nozzleTip);

    // Dynamic Live 3D High-Pressure Hose connecting dockside pump cart -> handheld gun grip!
    this._initDynamicHose();

    this.recoilOffset = 0;
    this.rollAngle = 0;
    this.targetRoll = 0;
    this.walkPhase = 0;
    this.needleAngle = 1.9;
    this.currentAimTarget = new THREE.Vector3(0, 1.4, 0);
    this.steelMat = steelMat;
    this.carbonMat = carbonMat;
  }

  _initDynamicHose() {
    this.hoseSegs = 22;
    this.hosePoints = [];
    for (let i = 0; i <= this.hoseSegs; i++) {
      this.hosePoints.push(new THREE.Vector3(5, 0.1, 4));
    }
    this.hoseCurve = new THREE.CatmullRomCurve3(this.hosePoints);
    const initGeo = new THREE.TubeGeometry(this.hoseCurve, 24, 0.016, 7, false);
    const hoseMat = new THREE.MeshStandardMaterial({
      color: 0x171c22,
      roughness: 0.72,
      metalness: 0.15
    });
    this.hoseMesh = new THREE.Mesh(initGeo, hoseMat);
    this.hoseMesh.castShadow = false;
    this.hoseMesh.receiveShadow = true;
    this.hoseMesh.frustumCulled = false;
    this.scene.add(this.hoseMesh);
    this.hoseUpdateAccum = 0;
  }

  setWasherStyle(washer, hasExtension) {
    this.bodyMat.color.set(washer.bodyColor || '#d97706');
    const isProTier = washer.psi >= 3800;
    const isCarbon = hasExtension || washer.psi >= 5200;

    this.barrel.material = isCarbon ? this.carbonMat : this.steelMat;
    this.twinBarrel.visible = isProTier;

    const lenScale = hasExtension ? 1.24 : washer.psi >= 3800 ? 1.12 : 1.0;
    this.barrel.scale.set(1, 1, lenScale);
    this.twinBarrel.scale.set(1, 1, lenScale);

    const tipZ = hasExtension ? -0.86 : washer.psi >= 3800 ? -0.80 : -0.76;
    this.coupler.position.z = tipZ + 0.04;
    this.tipMesh.position.z = tipZ;
    this.turboHead.position.z = tipZ - 0.01;
    this.foamAssembly.position.z = tipZ + 0.035;
    this.nozzleTip.position.z = tipZ - 0.032;
  }

  setNozzleStyle(nozzle, isVerticalFan) {
    this.tipMat.color.set(nozzle.color);
    this.tipMesh.visible = !nozzle.isTurbo;
    this.turboHead.visible = Boolean(nozzle.isTurbo);
    this.foamAssembly.visible = Boolean(nozzle.isSoap);
    this.targetRoll = isVerticalFan ? Math.PI / 2 : 0;
  }

  update(dt, simElapsed, camera, aimWorldPoint, isSpraying, washer, isMoving, pumpOutletWorld) {
    const right = _r.set(1, 0, 0).applyQuaternion(camera.quaternion);
    const up = _u.set(0, 1, 0).applyQuaternion(camera.quaternion);
    const forward = _f.set(0, 0, -1).applyQuaternion(camera.quaternion);

    if (isMoving) {
      this.walkPhase += dt * 7.5;
    }
    const bobX = isMoving ? Math.cos(this.walkPhase) * 0.012 : Math.cos(simElapsed * 1.3) * 0.003;
    const bobY = isMoving ? Math.abs(Math.sin(this.walkPhase)) * 0.014 : Math.sin(simElapsed * 1.8) * 0.004;

    const targetRecoil = isSpraying ? 0.032 * washer.recoil : 0;
    this.recoilOffset += (targetRecoil - this.recoilOffset) * Math.min(1, dt * 18);
    const vib = isSpraying ? (Math.random() - 0.5) * 0.0032 * washer.recoil : 0;
    const vibY = isSpraying ? (Math.random() - 0.5) * 0.0032 * washer.recoil : 0;

    this.root.position
      .copy(camera.position)
      .addScaledVector(right, 0.30 + bobX + vib)
      .addScaledVector(up, -0.26 + bobY + vibY)
      .addScaledVector(forward, 0.62 - this.recoilOffset);

    this.currentAimTarget.lerp(aimWorldPoint, Math.min(1, dt * 26));
    this.root.lookAt(this.currentAimTarget);

    // Pull the gun back when standing close, so its tip never pokes into the hull.
    const tipReach = -this.nozzleTip.position.z;
    const room = this.root.position.distanceTo(this.currentAimTarget) - tipReach - MIN_TIP_GAP;
    if (room < 0) {
      _f.copy(this.currentAimTarget).sub(this.root.position).normalize();
      this.root.position.addScaledVector(_f, room);
    }

    this.rollAngle += (this.targetRoll - this.rollAngle) * Math.min(1, dt * 16);
    this.tipMesh.rotation.z = this.rollAngle;

    if (this.turboHead.visible && isSpraying) {
      this.turboSpinner.rotation.z += dt * 36.0;
    }

    // Live analog PSI pressure gauge needle snaps smoothly to active PSI!
    const psiRatio = isSpraying ? Math.min(1.0, washer.psi / 5400) : 0.06;
    const targetNeedle = 1.95 - psiRatio * 3.9 + (isSpraying ? (Math.random() - 0.5) * 0.08 : 0);
    this.needleAngle += (targetNeedle - this.needleAngle) * Math.min(1, dt * 16);
    this.needlePivot.rotation.z = this.needleAngle;

    const trigTarget = isSpraying ? 0.22 : -0.25;
    this.trigger.rotation.x += (trigTarget - this.trigger.rotation.x) * Math.min(1, dt * 24);

    this.root.updateMatrixWorld(true);

    // Update dynamic flexible high-pressure hose (~24Hz to stay featherlight on CPU/GPU)
    if (pumpOutletWorld) {
      this.hoseUpdateAccum += dt;
      if (this.hoseUpdateAccum >= 0.042) {
        this.hoseUpdateAccum = 0;
        this._updateHoseGeometry(pumpOutletWorld, isSpraying, simElapsed);
      }
    }
  }

  _updateHoseGeometry(pumpPos, isSpraying, simElapsed) {
    const gunEnd = this.hoseAnchor.getWorldPosition(_hoseEnd);
    const segs = this.hoseSegs;
    const tautness = isSpraying ? 0.22 : 0.45; // Snaps slightly taut under hydraulic pressure!
    const pulse = isSpraying ? Math.sin(simElapsed * 38.0) * 0.008 : 0;

    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const p = this.hosePoints[i];
      p.lerpVectors(pumpPos, gunEnd, t);

      // Realistic heavy rubber hose drapes down onto the concrete slipway floor (y = 0.025)
      const drapeWeight = Math.sin(t * Math.PI);
      const naturalY = THREE.MathUtils.lerp(pumpPos.y, gunEnd.y, t) - drapeWeight * (1.55 + tautness * 0.65);
      p.y = Math.max(0.024, naturalY);

      // Gentle S-coil sweep along ground + hydraulic pressure tremor
      p.x += Math.sin(t * Math.PI * 2.0) * 0.28 * drapeWeight + pulse * drapeWeight;
      p.z += Math.cos(t * Math.PI) * 0.16 * drapeWeight;
    }

    const oldGeo = this.hoseMesh.geometry;
    this.hoseMesh.geometry = new THREE.TubeGeometry(this.hoseCurve, 22, 0.015, 6, false);
    oldGeo.dispose();
  }

  getNozzleWorldPosition(out = new THREE.Vector3()) {
    return this.nozzleTip.getWorldPosition(out);
  }
}

const _r = new THREE.Vector3();
const _u = new THREE.Vector3();
const _f = new THREE.Vector3();
const _hoseEnd = new THREE.Vector3();
