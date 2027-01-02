import * as THREE from 'three';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

/**
 * 3D Surface Encrustation, Peeling Clumps & Hidden Surprises System
 *
 * Ultra-fast instanced geometry (3 InstancedMesh draw calls total):
 *  1. Real 3D Ridged Acorn Barnacle Clusters (Balanus volcanic fluted calcareous shells
 *     with dark recessed opercular apertures) clinging biologically along marine hull waterlines
 *  2. 3D Sculpted Grime / Kelp / Road-Mud / Moss Clumps clinging to dirty surfaces across all jobs
 *  3. Real-Time Physics Tumbling Debris Pool: popped barnacle shells & torn mud/kelp/moss clods
 *     physically launch, tumble with gravity, bounce across the dry-dock concrete, and wash away
 *  4. Hidden Encrusted Surprises ("Discoveries") buried inside dense grime mounds on every job
 *     (e.g., Sunken Naval Cannonball, Brass Compass, Live Scuttling Harbor Crab, Gold Doubloon,
 *     Pearl Oyster, Lost Boat Keys, Emerald Signet Ring, Gold Pocket Watch)
 */

function mergeGeometriesWithColors(parts) {
  let totalVerts = 0;
  for (const p of parts) totalVerts += p.pos.length / 3;

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const colors = new Float32Array(totalVerts * 3);

  let offset = 0;
  for (const p of parts) {
    positions.set(p.pos, offset);
    normals.set(p.norm, offset);
    colors.set(p.col, offset);
    offset += p.pos.length;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeBoundingSphere();
  return geo;
}

/**
 * Builds a single high-detail volcanic ribbed acorn barnacle shell (oriented along +Y)
 * with 6 fluted calcareous plates, flared basal ring, serrated crown, and recessed dark operculum.
 */
function buildSingleAcornBarnacle(rBase, rTop, height, offsetX, offsetZ, tiltX, tiltZ, seed) {
  const segs = 8;
  const rings = 2; // base skirt -> ribbed calcareous cone -> serrated crown -> recessed dark mouth
  const outerGeo = new THREE.CylinderGeometry(rTop, rBase, height, segs, rings, true);
  outerGeo.translate(0, height * 0.5, 0);

  const posAttr = outerGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    let x = posAttr.getX(i);
    let y = posAttr.getY(i);
    let z = posAttr.getZ(i);
    const ang = Math.atan2(z, x);
    const hNorm = THREE.MathUtils.clamp(y / height, 0, 1);

    // 6 characteristic vertical calcareous plate flutes + organic asymmetry
    const rib = Math.cos(ang * 6.0 + seed * 3.1) * 0.16 + Math.sin(ang * 10.0 + seed) * 0.05;
    // Slight flare at the basal cement ring where shell grips the hull
    const baseFlare = hNorm < 0.30 ? (1.0 - hNorm * 3.3) * 0.20 : 0.0;
    const radialScale = 1.0 + rib * (0.4 + 0.6 * (1.0 - hNorm)) + baseFlare;
    x *= radialScale;
    z *= radialScale;

    // Jagged volcanic crown rim
    if (hNorm > 0.85) {
      y += Math.sin(ang * 6.0 + seed * 2.0) * height * 0.11;
    }
    posAttr.setXYZ(i, x, y, z);
  }
  const nonIdxOuter = outerGeo.toNonIndexed();
  nonIdxOuter.computeVertexNormals();
  outerGeo.dispose();

  // Dark recessed opercular mouth cone inside the crown
  const mouthGeo = new THREE.ConeGeometry(rTop * 0.96, height * 0.52, segs, 1, true);
  mouthGeo.rotateX(Math.PI); // Invert so tip points down into the volcano
  mouthGeo.translate(0, height * 0.72, 0);
  const nonIdxMouth = mouthGeo.toNonIndexed();
  nonIdxMouth.computeVertexNormals();
  mouthGeo.dispose();

  // Bake calcareous ivory-gray shell coloration + algal staining near base + dark purple-slate mouth
  const rotMat = new THREE.Matrix4()
    .makeTranslation(offsetX, 0, offsetZ)
    .multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(tiltX, seed * 6.28, tiltZ)));

  const bakePart = (geo, isMouth) => {
    geo.applyMatrix4(rotMat);
    const p = geo.attributes.position.array;
    const n = geo.attributes.normal.array;
    const c = new Float32Array(p.length);
    for (let i = 0; i < p.length; i += 3) {
      const py = p[i + 1];
      const hNorm = THREE.MathUtils.clamp(py / Math.max(height, 0.001), 0, 1);
      if (isMouth) {
        c[i] = 0.12;
        c[i + 1] = 0.10;
        c[i + 2] = 0.11;
      } else {
        // Pale calcified ivory shell crown, warm olive-gray staining near base cement
        const stripe = 0.92 + 0.08 * Math.sin(p[i] * 140.0 + p[i + 2] * 140.0);
        c[i] = THREE.MathUtils.lerp(0.46, 0.84, hNorm) * stripe;
        c[i + 1] = THREE.MathUtils.lerp(0.48, 0.81, hNorm) * stripe;
        c[i + 2] = THREE.MathUtils.lerp(0.39, 0.72, hNorm) * stripe;
      }
    }
    const out = { pos: new Float32Array(p), norm: new Float32Array(n), col: c };
    geo.dispose();
    return out;
  };

  return [bakePart(nonIdxOuter, false), bakePart(nonIdxMouth, true)];
}

/**
 * 3-Barnacle realistic biological cluster baked into one geometry (1 instance = 3 ribbed 3D shells!)
 */
function createBarnacleClusterGeometry() {
  const parts = [
    ...buildSingleAcornBarnacle(0.036, 0.017, 0.028, 0.0, 0.0, 0.02, -0.02, 0.15),
    ...buildSingleAcornBarnacle(0.025, 0.011, 0.020, 0.034, 0.018, -0.14, 0.18, 1.42),
    ...buildSingleAcornBarnacle(0.020, 0.009, 0.017, -0.028, 0.024, 0.16, 0.12, 2.75)
  ];
  return mergeGeometriesWithColors(parts);
}

/**
 * Sculpted irregular organic clod/clump geometry for clinging kelp, caked mud, & moss cushions
 */
function createOrganicClumpGeometry() {
  // Shared corners give it soft shading, so it reads as a clod of mud and not as a cut stone.
  const facets = new THREE.IcosahedronGeometry(0.048, 1);
  facets.deleteAttribute('normal');
  facets.deleteAttribute('uv');
  const base = mergeVertices(facets);
  facets.dispose();
  const pos = base.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    // Flatten organically against the hull/surface (+Y is outward normal) with craggy clod edges
    const bump =
      1.0 +
      0.34 * Math.sin(x * 46.0 + z * 31.0) +
      0.24 * Math.cos(y * 52.0 - x * 39.0);
    x *= bump * 1.38;
    z *= bump * 1.24;
    y = y < 0 ? y * 0.14 : y * 0.42 * bump;
    pos.setXYZ(i, x, y, z);
  }
  base.computeVertexNormals();
  base.computeBoundingSphere();
  return base;
}

/**
 * Creates a recognizable gleaming 3D surprise relic mesh for a given surprise definition
 */
function createSurpriseMesh(kind) {
  const g = new THREE.Group();
  const brass = new THREE.MeshStandardMaterial({ color: 0xe2b144, roughness: 0.22, metalness: 0.92, emissive: 0x3b2604, emissiveIntensity: 0.18 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xffcf40, roughness: 0.18, metalness: 0.95, emissive: 0x452d00, emissiveIntensity: 0.22 });
  const iron = new THREE.MeshStandardMaterial({ color: 0x3a4048, roughness: 0.42, metalness: 0.85 });
  const redCrab = new THREE.MeshStandardMaterial({ color: 0xd9381e, roughness: 0.32, metalness: 0.08 });
  const pearlMat = new THREE.MeshPhysicalMaterial({ color: 0xfffaf0, roughness: 0.08, metalness: 0.1, clearcoat: 1.0, emissive: 0x383228, emissiveIntensity: 0.25 });

  if (kind === 'cannonball') {
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 14), iron);
    ball.position.y = 0.075;
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.086, 0.012, 8, 20), brass);
    band.position.y = 0.075;
    band.rotation.x = Math.PI / 2;
    const fuse = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 0.032, 10), brass);
    fuse.position.y = 0.165;
    g.add(ball, band, fuse);
  } else if (kind === 'crab') {
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 10), redCrab);
    shell.scale.set(1.25, 0.48, 0.95);
    shell.position.y = 0.038;
    g.add(shell);
    for (const side of [-1, 1]) {
      const claw = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), redCrab);
      claw.scale.set(1.3, 0.7, 0.8);
      claw.position.set(side * 0.088, 0.042, 0.068);
      g.add(claw);
      for (let l = 0; l < 3; l++) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.005, 0.085, 6), redCrab);
        leg.position.set(side * 0.095, 0.025, -0.045 + l * 0.04);
        leg.rotation.z = side * 1.1;
        g.add(leg);
      }
    }
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111111 });
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.01, 6, 6), eyeMat);
      eye.position.set(side * 0.028, 0.065, 0.055);
      g.add(eye);
    }
  } else if (kind === 'compass') {
    const casing = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.076, 0.028, 18), brass);
    casing.position.y = 0.015;
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.031, 18), new THREE.MeshStandardMaterial({ color: 0xf6f0dc, roughness: 0.4 }));
    dial.position.y = 0.016;
    const needle = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.008, 0.085), redCrab);
    needle.position.y = 0.035;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.005, 6, 12), brass);
    ring.position.set(0, 0.02, -0.088);
    ring.rotation.x = Math.PI / 2;
    g.add(casing, dial, needle, ring);
  } else if (kind === 'doubloon') {
    const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.014, 18), gold);
    coin.position.y = 0.012;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.007, 6, 18), gold);
    rim.position.y = 0.019;
    rim.rotation.x = Math.PI / 2;
    g.add(coin, rim);
  } else if (kind === 'oyster') {
    const shellMat = new THREE.MeshStandardMaterial({ color: 0x7b8594, roughness: 0.55, metalness: 0.25 });
    const bot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 8), shellMat);
    bot.scale.set(1.1, 0.28, 1.25);
    bot.position.y = 0.02;
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 8), shellMat);
    top.scale.set(1.05, 0.24, 1.2);
    top.position.set(0, 0.075, -0.04);
    top.rotation.x = -0.65;
    const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.030, 14, 12), pearlMat);
    pearl.position.set(0, 0.046, 0.015);
    g.add(bot, top, pearl);
  } else if (kind === 'ring') {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.012, 10, 20), gold);
    band.position.y = 0.048;
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.024, 0),
      new THREE.MeshPhysicalMaterial({ color: 0x10b981, roughness: 0.06, metalness: 0.1, clearcoat: 1.0, emissive: 0x065f46, emissiveIntensity: 0.4 })
    );
    gem.position.y = 0.098;
    g.add(band, gem);
  } else {
    // Lost brass keys & red cork bobber
    const fob = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), redCrab);
    fob.position.set(-0.04, 0.04, 0);
    const kRing = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.005, 6, 14), brass);
    kRing.position.set(0.02, 0.02, 0);
    kRing.rotation.x = Math.PI / 2;
    const keyBlade = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.008, 0.018), gold);
    keyBlade.position.set(0.065, 0.02, 0.015);
    g.add(fob, kRing, keyBlade);
  }

  g.traverse((c) => {
    if (c.isMesh) {
      c.castShadow = true;
      c.receiveShadow = true;
    }
  });
  return g;
}

const SURPRISE_CATALOG = {
  marine: [
    { kind: 'cannonball', name: 'Sunken Naval Cannonball', icon: '💣', bonus: 95 },
    { kind: 'crab', name: 'Stowaway Red Harbor Crab', icon: '🦀', bonus: 65 },
    { kind: 'compass', name: "Brass Captain's Compass", icon: '🧭', bonus: 85 },
    { kind: 'oyster', name: 'Luminous Pearl Oyster', icon: '🦪', bonus: 110 },
    { kind: 'doubloon', name: 'Spanish Gold Doubloon', icon: '🪙', bonus: 90 },
    { kind: 'keys', name: 'Lost Marina Boat Keys', icon: '🔑', bonus: 55 }
  ],
  vehicle: [
    { kind: 'keys', name: 'Lost Vintage Ignition Keys', icon: '🔑', bonus: 65 },
    { kind: 'ring', name: 'Lost Emerald Signet Ring', icon: '💍', bonus: 105 },
    { kind: 'doubloon', name: 'Lucky Collector Gold Coin', icon: '🪙', bonus: 80 },
    { kind: 'compass', name: 'Brass Dash Compass', icon: '🧭', bonus: 75 }
  ],
  architectural: [
    { kind: 'cannonball', name: 'Buried Historic Cannonball', icon: '💣', bonus: 110 },
    { kind: 'ring', name: 'Ancient Emerald Signet Ring', icon: '💍', bonus: 120 },
    { kind: 'doubloon', name: 'Forgotten Gold Medallion', icon: '🪙', bonus: 95 },
    { kind: 'compass', name: 'Antique Brass Sundial Compass', icon: '🧭', bonus: 85 },
    { kind: 'oyster', name: 'Fossilized Pearl Shell', icon: '🦪', bonus: 90 }
  ]
};

export class EncrustationSystem {
  constructor(scene, onShadowDirty) {
    this.scene = scene;
    this.onShadowDirty = onShadowDirty || null;

    this.root = new THREE.Group();
    this.scene.add(this.root);

    this.barnacleGeo = createBarnacleClusterGeometry();
    this.clumpGeo = createOrganicClumpGeometry();

    this.barnacleMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.84,
      metalness: 0.04
    });

    this.clumpMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.90,
      metalness: 0.02
    });

    // Grit, darker hollows and a rough skin, so a clod looks like mud up close
    this.clumpMat.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vClod;')
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          vClod = position * 62.0;
          #ifdef USE_INSTANCING
            vClod = vClod * length(instanceMatrix[0].xyz) + instanceMatrix[3].xyz * 9.0;
          #endif`
        );
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          varying vec3 vClod;
          float clodHash(vec3 p) {
            p = fract(p * 0.1031);
            p += dot(p, p.yzx + 33.33);
            return fract((p.x + p.y) * p.z);
          }
          float clodNoise(vec3 x) {
            vec3 i = floor(x);
            vec3 f = fract(x);
            f = f * f * (3.0 - 2.0 * f);
            vec2 e = vec2(0.0, 1.0);
            return mix(
              mix(mix(clodHash(i), clodHash(i + e.yxx), f.x), mix(clodHash(i + e.xyx), clodHash(i + e.yyx), f.x), f.y),
              mix(mix(clodHash(i + e.xxy), clodHash(i + e.yxy), f.x), mix(clodHash(i + e.xyy), clodHash(i + e.yyy), f.x), f.y),
              f.z
            );
          }`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          float clod = clodNoise(vClod * 1.3) * 0.6 + clodNoise(vClod * 3.1) * 0.4;
          diffuseColor.rgb *= 0.42 + 1.15 * clod;`
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
          // Lumps lean the surface directly, so the grit stays smooth up close
          vec3 clodLean = vec3(clodNoise(vClod * 1.7 + 11.0), clodNoise(vClod * 1.7 + 37.0), clodNoise(vClod * 1.7 + 71.0)) - 0.5;
          normal = normalize(normal + clodLean * 1.3);`
        );
    };

    // Shared tumbling physics debris pool (both popped barnacles & torn mud/kelp/moss clods!)
    this.maxDebris = 180;
    this.debrisCursor = 0;
    this.debrisPool = [];
    for (let i = 0; i < this.maxDebris; i++) {
      this.debrisPool.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        rot: new THREE.Euler(),
        angVel: new THREE.Vector3(),
        baseScale: 1,
        age: 0,
        life: 0
      });
    }
    this.debrisMesh = new THREE.InstancedMesh(this.clumpGeo, this.clumpMat, this.maxDebris);
    this.debrisMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.debrisMesh.frustumCulled = false;
    this.debrisMesh.visible = false;
    this.root.add(this.debrisMesh);

    this.barnacleMesh = null;
    this.barnacles = [];
    this.barnacleCountAlive = 0;

    this.clumpMesh = null;
    this.clumps = [];
    this.clumpCountAlive = 0;

    this.surprises = [];
    this.surprisesFound = 0;
    this.shadowDirtyTimer = 0;
  }

  clear() {
    if (this.barnacleMesh) {
      this.root.remove(this.barnacleMesh);
      this.barnacleMesh.dispose();
      this.barnacleMesh = null;
    }
    if (this.clumpMesh) {
      this.root.remove(this.clumpMesh);
      this.clumpMesh.dispose();
      this.clumpMesh = null;
    }
    for (const s of this.surprises) {
      this.root.remove(s.mesh);
      s.mesh.traverse((child) => {
        if (child.isMesh) {
          if (child.geometry) child.geometry.dispose();
          if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
          else if (child.material) child.material.dispose();
        }
      });
    }
    this.barnacles = [];
    this.barnacleCountAlive = 0;
    this.clumps = [];
    this.clumpCountAlive = 0;
    this.surprises = [];
    this.surprisesFound = 0;

    for (let i = 0; i < this.maxDebris; i++) {
      this.debrisPool[i].active = false;
      this.debrisMesh.setMatrixAt(i, _zeroMat);
    }
    this.debrisMesh.instanceMatrix.needsUpdate = true;
    this.debrisMesh.visible = false;
  }

  /**
   * Samples true world-space surface points with area weighting (via MeshSurfaceSampler)
   * so both dense boat hulls and low-poly slabs/houses/pools receive rich 3D barnacles,
   * organic dirt/kelp/moss clumps, and 2-3 hidden surprises!
   */
  populateForJob(job, washableMeshes) {
    this.clear();
    if (!washableMeshes || washableMeshes.length === 0) return;

    const allSamples = [];
    const marineSamples = [];

    const samplesPerMesh = Math.max(220, Math.min(900, Math.floor(1800 / Math.max(1, washableMeshes.length))));
    const tmpPos = new THREE.Vector3();
    const tmpNorm = new THREE.Vector3();

    for (const mesh of washableMeshes) {
      const surf = mesh.userData?.washSurface;
      if (!surf || !mesh.geometry || !mesh.geometry.attributes.position) continue;
      mesh.updateWorldMatrix(true, false);

      const isMarineHull = (surf.dirtStyle ?? 0) < 3.5 && (surf.crustBase ?? 0) > 0.2;
      const normalMatrix = new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld);

      let sampler;
      try {
        sampler = new MeshSurfaceSampler(mesh).build();
      } catch {
        continue;
      }

      for (let i = 0; i < samplesPerMesh; i++) {
        sampler.sample(tmpPos, tmpNorm);
        const pt = tmpPos.clone().applyMatrix4(mesh.matrixWorld);
        if (pt.y < 0.05) continue;

        const nrm = tmpNorm.clone().applyMatrix3(normalMatrix).normalize();
        if (nrm.lengthSq() < 0.01) nrm.set(0, 1, 0);

        // The first job is washed from one spot, so nothing grows where that spot cannot reach.
        if (job.isFirstJob && nrm.dot(_eye.fromArray(job.cameraStart.pos).sub(pt).normalize()) < 0.4) continue;

        const sample = { pos: pt, normal: nrm, surface: surf, mesh, dirtStyle: surf.dirtStyle ?? job.dirtStyle };
        allSamples.push(sample);

        // Submerged/waterline zone strictly for biological 3D barnacles (never on trailers/cars/houses!)
        if (isMarineHull && pt.y <= job.waterlineY + 0.16 && nrm.y < 0.72) {
          marineSamples.push(sample);
        }
      }
    }

    // 1. Biological 3D Acorn Barnacle Colonies (ONLY on marine hulls, buoys, submarines!)
    const barnacleItems = [];
    if (marineSamples.length > 8) {
      const targetBarnacles = Math.min(260, Math.max(job.isFirstJob ? 14 : 95, Math.floor(marineSamples.length * (job.isFirstJob ? 0 : 0.28))));
      // Pick 12-16 biological colony centers along the waterline & lower hull
      const colonyCount = Math.min(15, Math.max(6, Math.floor(targetBarnacles / 16)));
      const colonies = [];
      for (let c = 0; c < colonyCount; c++) {
        colonies.push(marineSamples[Math.floor(Math.random() * marineSamples.length)]);
      }

      // Score marine samples by proximity to colony centers so barnacles form authentic dense clusters!
      for (let i = 0; i < marineSamples.length && barnacleItems.length < targetBarnacles; i++) {
        const s = marineSamples[Math.floor(Math.random() * marineSamples.length)];
        let nearColony = false;
        for (let c = 0; c < colonies.length; c++) {
          if (s.pos.distanceToSquared(colonies[c].pos) < 0.42) {
            nearColony = true;
            break;
          }
        }
        if (!nearColony && Math.random() > 0.14) continue;

        // Slight spacing check so clusters nestle without z-fighting
        let tooClose = false;
        for (let k = Math.max(0, barnacleItems.length - 18); k < barnacleItems.length; k++) {
          if (barnacleItems[k].pos.distanceToSquared(s.pos) < 0.0055) {
            tooClose = true;
            break;
          }
        }
        if (tooClose) continue;

        const scale = 0.72 + Math.random() * 0.78;
        const quat = new THREE.Quaternion().setFromUnitVectors(_upVec, s.normal);
        const spin = new THREE.Quaternion().setFromAxisAngle(_upVec, Math.random() * Math.PI * 2);
        quat.multiply(spin);

        barnacleItems.push({
          pos: s.pos.clone().addScaledVector(s.normal, -0.003),
          normal: s.normal.clone(),
          quat,
          baseScale: scale,
          hp: (0.75 + Math.random() * 0.55) * (job.barnacles || 1.0),
          maxHp: (0.75 + Math.random() * 0.55) * (job.barnacles || 1.0),
          alive: true,
          shake: 0,
          surface: s.surface
        });
      }
    }

    if (barnacleItems.length > 0) {
      this.barnacles = barnacleItems;
      this.barnacleCountAlive = barnacleItems.length;
      this.barnacleMesh = new THREE.InstancedMesh(this.barnacleGeo, this.barnacleMat, barnacleItems.length);
      this.barnacleMesh.castShadow = true;
      this.barnacleMesh.receiveShadow = true;

      for (let i = 0; i < barnacleItems.length; i++) {
        const b = barnacleItems[i];
        _dummy.position.copy(b.pos);
        _dummy.quaternion.copy(b.quat);
        _dummy.scale.setScalar(b.baseScale);
        _dummy.updateMatrix();
        this.barnacleMesh.setMatrixAt(i, _dummy.matrix);
      }
      this.barnacleMesh.instanceMatrix.needsUpdate = true;
      this.barnacleMesh.computeBoundingSphere();
      this.root.add(this.barnacleMesh);
    }

    // 2. Hidden Encrusted Surprises (2-3 per job buried inside extra-thick 3D grime mounds!)
    const catKey =
      job.category === 'cars' ? 'vehicle'
      : (job.category === 'boats' ? 'marine' : 'architectural');
    const catalog = SURPRISE_CATALOG[catKey];
    const surpriseCount = job.isFirstJob ? 0 : Math.min(3, Math.max(2, allSamples.length > 40 ? 3 : 2));
    const chosenSurprises = [];

    // Prefer visible exterior spots facing somewhat outward/upward, spaced nicely apart
    const goodSpots = allSamples.filter((s) => s.pos.y >= 0.35 && s.normal.y > -0.25);
    const pool = goodSpots.length >= 12 ? goodSpots : allSamples;
    const clumpItems = [];

    const colorForStyle = (style) => {
      if (style > 5.5) return new THREE.Color().setHSL(0.27 + Math.random() * 0.05, 0.34, 0.09 + Math.random() * 0.05); // Deep dark moss/algae pad
      if (style > 4.5) return new THREE.Color().setHSL(0.24 + Math.random() * 0.06, 0.28, 0.11 + Math.random() * 0.06); // Earthy stone moss & lichen
      if (style > 3.5) return new THREE.Color().setHSL(0.08 + Math.random() * 0.03, 0.34, 0.11 + Math.random() * 0.06); // Dark caked clay road mud
      return new THREE.Color().setHSL(0.19 + Math.random() * 0.07, 0.28, 0.08 + Math.random() * 0.05); // Dark wet tangled kelp & harbor silt
    };

    for (let sIdx = 0; sIdx < surpriseCount && pool.length > 0; sIdx++) {
      let picked = null;
      for (let attempt = 0; attempt < 40; attempt++) {
        const cand = pool[Math.floor(Math.random() * pool.length)];
        if (chosenSurprises.every((cs) => cs.pos.distanceTo(cand.pos) > 1.15)) {
          picked = cand;
          break;
        }
      }
      if (!picked) break;

      const def = catalog[(sIdx + Math.floor(Math.random() * catalog.length)) % catalog.length];
      const mesh = createSurpriseMesh(def.kind);
      const quat = new THREE.Quaternion().setFromUnitVectors(_upVec, picked.normal);
      mesh.position.copy(picked.pos).addScaledVector(picked.normal, 0.005);
      mesh.quaternion.copy(quat);
      mesh.scale.setScalar(0.001); // Hidden inside encrusted grime mound until uncovered!
      mesh.visible = false;
      this.root.add(mesh);

      const surpriseRecord = {
        ...def,
        pos: picked.pos.clone(),
        normal: picked.normal.clone(),
        baseQuat: quat.clone(),
        mesh,
        surface: picked.surface,
        clumpIndices: [],
        found: false,
        revealAnim: 0
      };
      const surpriseIdx = this.surprises.length;
      this.surprises.push(surpriseRecord);
      chosenSurprises.push(picked);

      // Build a dense 5-clump encrustation mound burying this surprise!
      const tangent = new THREE.Vector3(1, 0, 0).cross(picked.normal);
      if (tangent.lengthSq() < 0.01) tangent.set(0, 0, 1).cross(picked.normal);
      tangent.normalize();
      const bitangent = new THREE.Vector3().crossVectors(picked.normal, tangent).normalize();

      for (let m = 0; m < 5; m++) {
        const ang = (m / 5) * Math.PI * 2;
        const rad = m === 0 ? 0.0 : 0.068;
        const p = picked.pos
          .clone()
          .addScaledVector(tangent, Math.cos(ang) * rad)
          .addScaledVector(bitangent, Math.sin(ang) * rad)
          .addScaledVector(picked.normal, m === 0 ? 0.025 : 0.008);

        const cQuat = new THREE.Quaternion().setFromUnitVectors(_upVec, picked.normal);
        cQuat.multiply(new THREE.Quaternion().setFromAxisAngle(_upVec, Math.random() * Math.PI * 2));

        const cIndex = clumpItems.length;
        surpriseRecord.clumpIndices.push(cIndex);
        clumpItems.push({
          pos: p,
          normal: picked.normal.clone(),
          quat: cQuat,
          baseScale: m === 0 ? 1.85 : 1.35 + Math.random() * 0.35,
          color: colorForStyle(picked.dirtStyle),
          hp: (0.72 + Math.random() * 0.35) * Math.max(0.85, job.hardness || 1.0),
          maxHp: (0.72 + Math.random() * 0.35) * Math.max(0.85, job.hardness || 1.0),
          alive: true,
          shake: 0,
          surpriseIdx,
          surface: picked.surface
        });
      }
    }

    // 3. Regular Clinging 3D Mud / Kelp / Moss Clumps scattered across dirty surfaces
    const targetClumps = job.isFirstJob ? 16 : Math.min(165, Math.max(70, Math.floor(allSamples.length * 0.14)));
    for (let i = 0; i < targetClumps && allSamples.length > 0; i++) {
      const s = allSamples[Math.floor(Math.random() * allSamples.length)];
      // On boats, bias heavy clumps toward waterline & lower hull/deck; on vehicles toward lower mud panels
      if (s.dirtStyle < 3.5 && s.pos.y > job.waterlineY + 0.65 && Math.random() > 0.25) continue;
      if (s.dirtStyle === 4 && s.pos.y > job.waterlineY + 0.55 && Math.random() > 0.22) continue;

      const cQuat = new THREE.Quaternion().setFromUnitVectors(_upVec, s.normal);
      cQuat.multiply(new THREE.Quaternion().setFromAxisAngle(_upVec, Math.random() * Math.PI * 2));

      clumpItems.push({
        pos: s.pos.clone().addScaledVector(s.normal, -0.004),
        normal: s.normal.clone(),
        quat: cQuat,
        // Trailer beams and the first job's life ring are thin, so the mud on them comes in smaller lumps
        baseScale: (0.72 + Math.random() * 0.92) * (job.isFirstJob ? 0.55 : s.dirtStyle !== job.dirtStyle ? 0.6 : 1),
        color: colorForStyle(s.dirtStyle),
        hp: (0.38 + Math.random() * 0.45) * Math.max(0.75, (job.hardness || 1.0) * 0.85),
        maxHp: (0.38 + Math.random() * 0.45) * Math.max(0.75, (job.hardness || 1.0) * 0.85),
        alive: true,
        shake: 0,
        surpriseIdx: -1,
        surface: s.surface
      });
    }

    if (clumpItems.length > 0) {
      this.clumps = clumpItems;
      this.clumpCountAlive = clumpItems.length;
      this.clumpMesh = new THREE.InstancedMesh(this.clumpGeo, this.clumpMat, clumpItems.length);
      this.clumpMesh.castShadow = true;
      this.clumpMesh.receiveShadow = true;

      for (let i = 0; i < clumpItems.length; i++) {
        const c = clumpItems[i];
        _dummy.position.copy(c.pos);
        _dummy.quaternion.copy(c.quat);
        _dummy.scale.setScalar(c.baseScale);
        _dummy.updateMatrix();
        this.clumpMesh.setMatrixAt(i, _dummy.matrix);
        this.clumpMesh.setColorAt(i, c.color);
      }
      this.clumpMesh.instanceMatrix.needsUpdate = true;
      if (this.clumpMesh.instanceColor) this.clumpMesh.instanceColor.needsUpdate = true;
      this.clumpMesh.computeBoundingSphere();
      this.root.add(this.clumpMesh);
    }

    if (this.onShadowDirty) this.onShadowDirty();
  }

  _spawnTumblingDebris(pos, normal, sprayDir, color, baseScale, count = 2) {
    for (let n = 0; n < count; n++) {
      const slot = this.debrisCursor % this.maxDebris;
      this.debrisCursor++;
      const d = this.debrisPool[slot];
      d.active = true;
      d.age = 0;
      d.life = 1.45 + Math.random() * 0.95;
      d.baseScale = baseScale * (0.48 + Math.random() * 0.45);
      d.pos.copy(pos).addScaledVector(normal, 0.03 + Math.random() * 0.03);

      // Deflect off the surface normal + glancing spray jet kick so clumps physically blast outward!
      const speed = 1.4 + Math.random() * 2.6;
      d.vel
        .copy(normal)
        .multiplyScalar(speed * 0.65)
        .addScaledVector(sprayDir, -speed * 0.15)
        .add(
          _tmpVel.set(
            (Math.random() - 0.5) * speed * 1.15,
            0.6 + Math.random() * 1.6,
            (Math.random() - 0.5) * speed * 1.15
          )
        );
      d.rot.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      d.angVel.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14);
      this.debrisMesh.setColorAt(slot, color);
    }
    if (this.debrisMesh.instanceColor) this.debrisMesh.instanceColor.needsUpdate = true;
    this.debrisMesh.visible = true;
  }

  /**
   * Apply water-jet erosion to nearby 3D barnacles & clinging dirt clumps, popping them off physically!
   */
  applySpray(params, dt, callbacks = {}) {
    const {
      nozzlePos,
      sprayDir,
      hitPoint,
      fanHalfAngle,
      power,
      softCut,
      hardCut,
      isSoap
    } = params;

    const hitDist = nozzlePos.distanceTo(hitPoint);
    const hitRadius = Math.max(0.28, hitDist * fanHalfAngle * 1.35 + 0.14);
    const hitRadiusSq = hitRadius * hitRadius;
    const standoff = 1.0 / (1.0 + 0.15 * hitDist * hitDist);
    const hardPower = power * standoff * hardCut * (isSoap ? 0.15 : 1.0);
    const softPower = power * standoff * softCut * (isSoap ? 0.35 : 1.0);

    let barnaclesMatrixDirty = false;
    let clumpsMatrixDirty = false;
    let poppedBarnacle = false;
    let poppedClump = false;

    // 1. Erode & Pop 3D Ridged Barnacles (requires real narrow/high-PSI power!)
    if (this.barnacleMesh && this.barnacleCountAlive > 0) {
      for (let i = 0; i < this.barnacles.length; i++) {
        const b = this.barnacles[i];
        if (!b.alive) continue;
        const dSq = b.pos.distanceToSquared(hitPoint);
        if (dSq > hitRadiusSq) continue;

        const falloff = 1.0 - Math.sqrt(dSq) / hitRadius;
        const stress = hardPower * falloff;
        // Authentic resistance threshold matching the hull barnacle balance!
        if (stress > 0.24) {
          b.hp -= (stress - 0.16) * dt * 2.0;
          b.shake = 1.0;
          if (b.hp <= 0) {
            b.alive = false;
            this.barnacleCountAlive--;
            this.barnacleMesh.setMatrixAt(i, _zeroMat);
            barnaclesMatrixDirty = true;
            poppedBarnacle = true;

            // Launch 2 chunky calcareous ivory shell fragments!
            this._spawnTumblingDebris(b.pos, b.normal, sprayDir, _shellColor, b.baseScale * 0.72, 2);
          } else {
            // Subtle micro-vibration while jet hammers the barnacle
            _dummy.position.copy(b.pos).addScaledVector(b.normal, Math.sin(performance.now() * 0.08 + i) * 0.004);
            _dummy.quaternion.copy(b.quat);
            const shrink = 0.78 + 0.22 * THREE.MathUtils.clamp(b.hp / b.maxHp, 0, 1);
            _dummy.scale.setScalar(b.baseScale * shrink);
            _dummy.updateMatrix();
            this.barnacleMesh.setMatrixAt(i, _dummy.matrix);
            barnaclesMatrixDirty = true;
          }
        }
      }
      if (barnaclesMatrixDirty) {
        this.barnacleMesh.instanceMatrix.needsUpdate = true;
        if (this.barnacleCountAlive === 0) this.barnacleMesh.visible = false;
      }
    }

    // 2. Peel & Blast Off 3D Mud / Kelp / Moss Clumps (and excavate hidden surprises!)
    if (this.clumpMesh && this.clumpCountAlive > 0) {
      for (let i = 0; i < this.clumps.length; i++) {
        const c = this.clumps[i];
        if (!c.alive) continue;
        const dSq = c.pos.distanceToSquared(hitPoint);
        if (dSq > hitRadiusSq * 1.25) continue;

        const falloff = 1.0 - Math.sqrt(dSq) / (hitRadius * 1.12);
        const stress = (c.surpriseIdx >= 0 ? hardPower * 0.7 + softPower * 0.5 : softPower) * falloff;
        if (stress > 0.10) {
          c.hp -= stress * dt * 2.6;
          if (c.hp <= 0) {
            c.alive = false;
            this.clumpCountAlive--;
            this.clumpMesh.setMatrixAt(i, _zeroMat);
            clumpsMatrixDirty = true;
            poppedClump = true;

            this._spawnTumblingDebris(c.pos, c.normal, sprayDir, c.color, c.baseScale * 0.92, 2);

            if (c.surpriseIdx >= 0) {
              this._checkSurpriseUncovered(c.surpriseIdx, sprayDir, callbacks.onSurpriseFound);
            }
          } else {
            const pct = THREE.MathUtils.clamp(c.hp / c.maxHp, 0.25, 1);
            _dummy.position.copy(c.pos);
            _dummy.quaternion.copy(c.quat);
            _dummy.scale.setScalar(c.baseScale * (0.55 + 0.45 * pct));
            _dummy.updateMatrix();
            this.clumpMesh.setMatrixAt(i, _dummy.matrix);
            clumpsMatrixDirty = true;
          }
        }
      }
      if (clumpsMatrixDirty) {
        this.clumpMesh.instanceMatrix.needsUpdate = true;
        if (this.clumpCountAlive === 0) this.clumpMesh.visible = false;
      }
    }

    if (poppedBarnacle && callbacks.onBarnaclePop) callbacks.onBarnaclePop();
    if (poppedClump && callbacks.onClumpPop) callbacks.onClumpPop();
    if (poppedBarnacle || poppedClump) {
      this.shadowDirtyTimer = Math.max(this.shadowDirtyTimer, 0.01);
    }
  }

  _checkSurpriseUncovered(surpriseIdx, sprayDir, onSurpriseFound) {
    const s = this.surprises[surpriseIdx];
    if (!s || s.found) return;

    // Count remaining alive clumps covering this surprise; reveal once <= 1 remains (bursts final clump too!)
    let aliveCount = 0;
    for (const ci of s.clumpIndices) {
      if (this.clumps[ci]?.alive) aliveCount++;
    }
    if (aliveCount <= 1) {
      // Shatter any final clump on the mound dramatically
      for (const ci of s.clumpIndices) {
        const c = this.clumps[ci];
        if (c && c.alive) {
          c.alive = false;
          this.clumpCountAlive--;
          this.clumpMesh.setMatrixAt(ci, _zeroMat);
          this._spawnTumblingDebris(c.pos, c.normal, sprayDir, c.color, c.baseScale, 2);
        }
      }
      if (this.clumpMesh) this.clumpMesh.instanceMatrix.needsUpdate = true;

      s.found = true;
      s.revealAnim = 0.01;
      s.mesh.visible = true;
      this.surprisesFound++;
      if (onSurpriseFound) onSurpriseFound(s);
    }
  }

  /**
   * When an individual surface auto-snaps 100% clean, clear any leftover barnacles/clumps on that surface
   */
  clearForSurface(surface) {
    if (!surface) return;
    let dirtyShadow = false;
    if (this.barnacleMesh && this.barnacleCountAlive > 0) {
      let changed = false;
      for (let i = 0; i < this.barnacles.length; i++) {
        const b = this.barnacles[i];
        if (b.alive && b.surface === surface) {
          b.alive = false;
          this.barnacleCountAlive--;
          this.barnacleMesh.setMatrixAt(i, _zeroMat);
          changed = true;
        }
      }
      if (changed) {
        this.barnacleMesh.instanceMatrix.needsUpdate = true;
        if (this.barnacleCountAlive <= 0) this.barnacleMesh.visible = false;
        dirtyShadow = true;
      }
    }
    if (this.clumpMesh && this.clumpCountAlive > 0) {
      let changed = false;
      for (let i = 0; i < this.clumps.length; i++) {
        const c = this.clumps[i];
        if (c.alive && c.surface === surface) {
          c.alive = false;
          this.clumpCountAlive--;
          this.clumpMesh.setMatrixAt(i, _zeroMat);
          changed = true;
        }
      }
      if (changed) {
        this.clumpMesh.instanceMatrix.needsUpdate = true;
        if (this.clumpCountAlive <= 0) this.clumpMesh.visible = false;
        dirtyShadow = true;
      }
    }
    // Reveal any surprise on this surface visually (without unearned discovery bonus)
    for (const s of this.surprises) {
      if (!s.found && s.surface === surface) {
        s.found = true;
        s.revealAnim = 0.01;
        s.mesh.visible = true;
      }
    }
    if (dirtyShadow && this.onShadowDirty) this.onShadowDirty();
  }

  /**
   * When the entire job completes, clear any leftover barnacles/clumps and reveal any unfound surprises
   * visually on the spotless vessel (without awarding unearned cash bonuses).
   */
  clearAllRemainingEncrustations() {
    if (this.barnacleMesh && this.barnacleCountAlive > 0) {
      for (let i = 0; i < this.barnacles.length; i++) {
        this.barnacles[i].alive = false;
        this.barnacleMesh.setMatrixAt(i, _zeroMat);
      }
      this.barnacleCountAlive = 0;
      this.barnacleMesh.instanceMatrix.needsUpdate = true;
      this.barnacleMesh.visible = false;
    }
    if (this.clumpMesh && this.clumpCountAlive > 0) {
      for (let i = 0; i < this.clumps.length; i++) {
        this.clumps[i].alive = false;
        this.clumpMesh.setMatrixAt(i, _zeroMat);
      }
      this.clumpCountAlive = 0;
      this.clumpMesh.instanceMatrix.needsUpdate = true;
      this.clumpMesh.visible = false;
    }
    // Reveal any un-discovered surprises visually without awarding unearned bonus cash
    for (const s of this.surprises) {
      if (!s.found) {
        s.found = true;
        s.revealAnim = 0.01;
        s.mesh.visible = true;
      }
    }
    if (this.onShadowDirty) this.onShadowDirty();
  }

  update(dt, elapsedTime) {
    // Throttle shadow map rebuilds to at most 4Hz during active barnacle/clump popping
    if (this.shadowDirtyTimer > 0) {
      this.shadowDirtyTimer += dt;
      if (this.shadowDirtyTimer >= 0.25) {
        this.shadowDirtyTimer = 0;
        if (this.onShadowDirty) this.onShadowDirty();
      }
    }

    // Animate newly uncovered surprises (elastic pop-in + live crab scuttling wiggle!)
    for (let i = 0; i < this.surprises.length; i++) {
      const s = this.surprises[i];
      if (!s.found) continue;
      if (s.revealAnim < 1.0) {
        s.revealAnim = Math.min(1.0, s.revealAnim + dt * 3.6);
        const t = s.revealAnim;
        const overshoot = 1.0 + Math.sin(t * Math.PI) * 0.28;
        s.mesh.scale.setScalar(t * overshoot);
      } else {
        s.mesh.scale.setScalar(1.0);
        if (s.kind === 'crab') {
          // Live freed harbor crab wiggles excitedly on the clean hull!
          const wiggle = Math.sin(elapsedTime * 7.5 + i) * 0.14;
          s.mesh.quaternion.copy(s.baseQuat).multiply(_wiggleQuat.setFromAxisAngle(_upVec, wiggle));
        }
      }
    }

    // Step tumbling 3D debris chunks (gravity + concrete floor bounce + wash-away shrink)
    if (!this.debrisMesh.visible) return;

    let anyActive = false;
    for (let i = 0; i < this.maxDebris; i++) {
      const d = this.debrisPool[i];
      if (!d.active) continue;

      d.age += dt;
      if (d.age >= d.life) {
        d.active = false;
        this.debrisMesh.setMatrixAt(i, _zeroMat);
        continue;
      }

      anyActive = true;
      d.vel.y -= 9.8 * dt;
      d.pos.addScaledVector(d.vel, dt);

      // Bounce and skid realistically on the dry-dock concrete slipway!
      if (d.pos.y < 0.028) {
        d.pos.y = 0.028;
        d.vel.y = Math.abs(d.vel.y) * 0.30;
        d.vel.x *= 0.72;
        d.vel.z *= 0.72;
        d.angVel.multiplyScalar(0.75);
      }

      d.rot.x += d.angVel.x * dt;
      d.rot.y += d.angVel.y * dt;
      d.rot.z += d.angVel.z * dt;

      const fade = d.age > d.life * 0.72 ? 1.0 - (d.age - d.life * 0.72) / (d.life * 0.28) : 1.0;
      _dummy.position.copy(d.pos);
      _dummy.rotation.copy(d.rot);
      _dummy.scale.setScalar(Math.max(0.001, d.baseScale * fade));
      _dummy.updateMatrix();
      this.debrisMesh.setMatrixAt(i, _dummy.matrix);
    }

    this.debrisMesh.instanceMatrix.needsUpdate = true;
    if (!anyActive) {
      this.debrisMesh.visible = false;
    }
  }
}

const _dummy = new THREE.Object3D();
const _zeroMat = new THREE.Matrix4().makeScale(0, 0, 0);
const _upVec = new THREE.Vector3(0, 1, 0);
const _vA = new THREE.Vector3();
const _eye = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vC = new THREE.Vector3();
const _edge1 = new THREE.Vector3();
const _edge2 = new THREE.Vector3();
const _triNorm = new THREE.Vector3();
const _tmpVel = new THREE.Vector3();
const _wiggleQuat = new THREE.Quaternion();
const _shellColor = new THREE.Color(0xdcd8c8);
