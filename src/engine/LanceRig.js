import * as THREE from 'three';

/**
 * First-Person / Aim-Tracked 3D Pressure Washer Lance Rig
 * Smoothly aims from lower-right camera anchor straight at the active 3D spray target,
 * with live PSI recoil, hydraulic vibration, trigger pull, and swappable nozzle tips.
 */
export class LanceRig {
  constructor(scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.scene.add(this.root);

    this.pivot = new THREE.Group();
    this.root.add(this.pivot);

    // Materials
    this.bodyMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.36,
      metalness: 0.15
    });
    const gripMat = new THREE.MeshStandardMaterial({ color: 0x1c2128, roughness: 0.82, metalness: 0.08 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xd8e0e8, roughness: 0.22, metalness: 0.92 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a246, roughness: 0.26, metalness: 0.9 });
    this.tipMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.35, metalness: 0.2 });

    // Gun handle & housing (points down -Z)
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.09, 0.26), this.bodyMat);
    housing.position.set(0, 0, 0.02);
    this.pivot.add(housing);

    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.15, 0.075), gripMat);
    grip.position.set(0, -0.095, 0.07);
    grip.rotation.x = 0.28;
    this.pivot.add(grip);

    // Trigger lever
    this.trigger = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.062, 0.022), new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.45 }));
    this.trigger.position.set(0, -0.065, -0.01);
    this.trigger.rotation.x = -0.25;
    this.pivot.add(this.trigger);

    // Trigger guard
    const guard = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.007, 8, 16, Math.PI), gripMat);
    guard.position.set(0, -0.075, -0.005);
    guard.rotation.y = Math.PI / 2;
    guard.rotation.z = Math.PI;
    this.pivot.add(guard);

    // High-pressure stainless steel lance barrel
    const barrelGeo = new THREE.CylinderGeometry(0.011, 0.013, 0.62, 16);
    barrelGeo.rotateX(Math.PI / 2);
    this.barrel = new THREE.Mesh(barrelGeo, steelMat);
    this.barrel.position.set(0, 0.012, -0.40);
    this.pivot.add(this.barrel);

    // Insulated rubber grip sleeve on wand
    const sleeveGeo = new THREE.CylinderGeometry(0.019, 0.019, 0.19, 16);
    sleeveGeo.rotateX(Math.PI / 2);
    const sleeve = new THREE.Mesh(sleeveGeo, gripMat);
    sleeve.position.set(0, 0.012, -0.24);
    this.pivot.add(sleeve);

    // Quick-connect brass coupler
    const couplerGeo = new THREE.CylinderGeometry(0.019, 0.016, 0.048, 16);
    couplerGeo.rotateX(Math.PI / 2);
    this.coupler = new THREE.Mesh(couplerGeo, brassMat);
    this.coupler.position.set(0, 0.012, -0.71);
    this.pivot.add(this.coupler);

    // Interchangeable colored quick-connect nozzle tip
    const tipGeo = new THREE.ConeGeometry(0.018, 0.046, 16);
    tipGeo.rotateX(-Math.PI / 2);
    this.tipMesh = new THREE.Mesh(tipGeo, this.tipMat);
    this.tipMesh.position.set(0, 0.012, -0.75);
    this.pivot.add(this.tipMesh);

    // Optional soap foam bottle hanging under coupler (shown only when Foam Cannon is selected)
    const bottleMat = new THREE.MeshPhysicalMaterial({
      color: 0xc4b5fd,
      roughness: 0.2,
      transmission: 0.45,
      transparent: true,
      opacity: 0.85
    });
    this.foamBottle = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.046, 0.14, 16), bottleMat);
    this.foamBottle.position.set(0, -0.075, -0.72);
    this.foamBottle.visible = false;
    this.pivot.add(this.foamBottle);

    // Flexible black hose exit at bottom of grip
    const hoseGeo = new THREE.CylinderGeometry(0.014, 0.016, 0.42, 10);
    const hose = new THREE.Mesh(hoseGeo, gripMat);
    hose.position.set(0, -0.34, 0.14);
    hose.rotation.x = 0.24;
    this.pivot.add(hose);

    // Tip marker object to query exact nozzle world position
    this.nozzleTip = new THREE.Object3D();
    this.nozzleTip.position.set(0, 0.012, -0.775);
    this.pivot.add(this.nozzleTip);

    this.recoilOffset = 0;
    this.rollAngle = 0;
    this.targetRoll = 0;
    this.walkPhase = 0;
    this.currentAimTarget = new THREE.Vector3(0, 1.4, 0);
  }

  setWasherStyle(washer, hasExtension) {
    this.bodyMat.color.set(washer.bodyColor || '#d97706');
    const lenScale = hasExtension ? 1.24 : 1.0;
    this.barrel.scale.set(1, 1, lenScale);
    const tipZ = hasExtension ? -0.84 : -0.75;
    this.coupler.position.z = tipZ + 0.04;
    this.tipMesh.position.z = tipZ;
    this.foamBottle.position.z = tipZ + 0.03;
    this.nozzleTip.position.z = tipZ - 0.025;
  }

  setNozzleStyle(nozzle, isVerticalFan) {
    this.tipMat.color.set(nozzle.color);
    this.foamBottle.visible = Boolean(nozzle.isSoap);
    this.targetRoll = isVerticalFan ? Math.PI / 2 : 0;
  }

  update(dt, elapsedTime, camera, aimWorldPoint, isSpraying, washer, isMoving) {
    // Anchor lance smoothly in camera's lower-right hand space
    const right = _r.set(1, 0, 0).applyQuaternion(camera.quaternion);
    const up = _u.set(0, 1, 0).applyQuaternion(camera.quaternion);
    const forward = _f.set(0, 0, -1).applyQuaternion(camera.quaternion);

    if (isMoving) {
      this.walkPhase += dt * 7.5;
    }
    const bobX = isMoving ? Math.cos(this.walkPhase) * 0.012 : Math.cos(elapsedTime * 1.3) * 0.003;
    const bobY = isMoving ? Math.abs(Math.sin(this.walkPhase)) * 0.014 : Math.sin(elapsedTime * 1.8) * 0.004;

    // PSI recoil pushback + hydraulic pressure micro-shiver
    const targetRecoil = isSpraying ? 0.032 * washer.recoil : 0;
    this.recoilOffset += (targetRecoil - this.recoilOffset) * Math.min(1, dt * 18);
    const vib = isSpraying ? (Math.random() - 0.5) * 0.0032 * washer.recoil : 0;
    const vibY = isSpraying ? (Math.random() - 0.5) * 0.0032 * washer.recoil : 0;

    this.root.position
      .copy(camera.position)
      .addScaledVector(right, 0.30 + bobX + vib)
      .addScaledVector(up, -0.26 + bobY + vibY)
      .addScaledVector(forward, 0.62 - this.recoilOffset);

    // Smoothly aim barrel at target point
    this.currentAimTarget.lerp(aimWorldPoint, Math.min(1, dt * 26));
    this.root.lookAt(this.currentAimTarget);

    // Rotate fan tip smoothly on R orientation toggle
    this.rollAngle += (this.targetRoll - this.rollAngle) * Math.min(1, dt * 16);
    this.tipMesh.rotation.z = this.rollAngle;

    // Pull trigger inward while spraying
    const trigTarget = isSpraying ? 0.22 : -0.25;
    this.trigger.rotation.x += (trigTarget - this.trigger.rotation.x) * Math.min(1, dt * 24);

    this.root.updateMatrixWorld(true);
  }

  getNozzleWorldPosition(out = new THREE.Vector3()) {
    return this.nozzleTip.getWorldPosition(out);
  }
}

const _r = new THREE.Vector3();
const _u = new THREE.Vector3();
const _f = new THREE.Vector3();
