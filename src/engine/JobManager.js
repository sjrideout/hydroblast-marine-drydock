import * as THREE from 'three';
import { createDracoGLTFLoader } from './createGltfLoader.js';
import { createWashableMaterial } from './WashableMaterial.js';

/**
 * Loads all cleaning jobs exclusively from photorealistic CC0 3D models (Mint.gg & Poly Haven),
 * seats hauled-out boats cleanly onto a real CC0 Boat Trailer (or heavy oak dry-dock blocks),
 * and wraps every mesh's original baked PBR textures inside our GPU WashableMaterial shader!
 */
export class JobManager {
  constructor(scene, dirtSim, sharedUniforms) {
    this.scene = scene;
    this.dirtSim = dirtSim;
    this.sharedUniforms = sharedUniforms;
    this.gltfLoader = createDracoGLTFLoader();

    this.activeGroup = null;
    this.raycastTargets = [];
    this.dripBounds = null;
    this.currentJob = null;
  }

  clearCurrent() {
    if (this.activeGroup) {
      this.scene.remove(this.activeGroup);
      this.activeGroup.traverse((obj) => {
        if (obj.isMesh) {
          if (obj.geometry) {
            if (obj.geometry.disposeBoundsTree) obj.geometry.disposeBoundsTree();
            obj.geometry.dispose();
          }
          if (obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
            else obj.material.dispose();
          }
        }
      });
      this.activeGroup = null;
    }
    this.raycastTargets = [];
    this.dripBounds = null;
    this.dirtSim.clearAll();
  }

  _loadGLTF(url) {
    return new Promise((resolve, reject) => {
      this.gltfLoader.load(url, resolve, undefined, reject);
    });
  }

  async loadJob(job) {
    this.clearCurrent();
    this.currentJob = job;

    if (job.type === 'pavement') {
      return this._loadCobblestonePavement(job);
    }

    const root = new THREE.Group();
    const raycastTargets = [];

    // Load primary CC0 hero model (and optionally the CC0 boat trailer in parallel!)
    const promises = [this._loadGLTF(job.modelUrl)];
    if (job.useTrailer) {
      promises.push(this._loadGLTF(job.trailerUrl || './assets/models/props/boat_trailer.glb'));
    }

    const [heroGltf, trailerGltf] = await Promise.all(promises);

    let yBaseOffset = 0.0;

    if (job.useTrailer && trailerGltf) {
      const trailer = trailerGltf.scene;
      if (!job.trailerUrl) this._fitTrailer(trailer, job);
      root.add(trailer);
      root.updateMatrixWorld(true);

      // Make the boat trailer washable with realistic ramp mud & road dust ONLY (zero barnacles/algae!)
      this._wrapModelMeshes(trailer, job, raycastTargets, {
        idPrefix: `${job.id}_trailer`,
        defaultLabel: job.trailerLabel || 'Galvanized Boat Trailer',
        materialType: 'metal',
        dirtStyle: 4,
        porosity: 0.42,
        siltBase: 0.78,
        crustBase: 0.0,
        resolution: 512,
        rewardShare: 0.45
      });

      yBaseOffset = job.boatLiftY ?? 0.56;
    } else if (job.cradleSize) {
      // Heavy dry-dock timber skids & steel stands for larger vessels/buoy/cannon
      const [skidW, skidH, skidL] = job.cradleSize;
      const oakMat = new THREE.MeshStandardMaterial({ color: 0x5d4733, roughness: 0.92 });
      const steelBlue = new THREE.MeshStandardMaterial({ color: 0x1e4e79, roughness: 0.48, metalness: 0.72 });

      for (const sx of [-skidW * 0.32, skidW * 0.32]) {
        const skid = new THREE.Mesh(new THREE.BoxGeometry(0.28, skidH, skidL), oakMat);
        skid.position.set(sx, skidH * 0.5, 0);
        skid.castShadow = true;
        skid.receiveShadow = true;
        root.add(skid);
      }
      if (skidL >= 5.0) {
        const poleGeo = new THREE.CylinderGeometry(0.04, 0.045, skidH + 0.45, 10);
        for (const [jx, jz] of [
          [-skidW * 0.46, -skidL * 0.35],
          [ skidW * 0.46, -skidL * 0.35],
          [-skidW * 0.46,  skidL * 0.35],
          [ skidW * 0.46,  skidL * 0.35]
        ]) {
          const jack = new THREE.Mesh(poleGeo, steelBlue);
          jack.position.set(jx, (skidH + 0.45) * 0.5, jz);
          jack.castShadow = true;
          root.add(jack);
        }
      }
      yBaseOffset = skidH;
    } else if (job.rackY) {
      // A plank rack that holds a small piece at eye level. Water that misses the piece lands on the planks.
      const plankMat = new THREE.MeshStandardMaterial({ color: 0x6b5440, roughness: 0.9 });
      const top = job.rackY + job.targetHeight + 0.2;
      const bottom = job.rackY - 0.2;
      const plankH = (top - bottom) / 5;
      const addWood = (w, h, d, x, y, z) => {
        const wood = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), plankMat);
        wood.position.set(x, y, z);
        wood.castShadow = true;
        wood.receiveShadow = true;
        wood.userData.label = 'Wooden Rack';
        root.add(wood);
        raycastTargets.push(wood);
      };
      for (let i = 0; i < 5; i++) addWood(1.9, plankH - 0.02, 0.05, 0, bottom + plankH * (i + 0.5), -0.17);
      for (const x of [-0.72, 0.72]) addWood(0.12, top + 0.08, 0.1, x, (top + 0.08) / 2, -0.25);
      yBaseOffset = job.rackY;
    }

    const model = heroGltf.scene;
    // A boat with its own trailer was modelled together with it, already in place on the dock.
    if (!job.trailerUrl) this._fitHero(model, job, yBaseOffset);
    root.add(model);
    root.updateMatrixWorld(true);

    this._wrapModelMeshes(model, job, raycastTargets, {
      idPrefix: job.id,
      defaultLabel: job.title,
      materialType: job.materialType || 'fiberglass',
      porosity: job.porosity ?? 0.18,
      siltBase: job.siltBase ?? 0.94,
      crustBase: job.crustBase ?? 0.88,
      resolution: 1024,
      rewardShare: 1.6
    });

    const finalBox = new THREE.Box3().setFromObject(model);
    const dripBounds = {
      minX: finalBox.min.x * 0.72,
      maxX: finalBox.max.x * 0.72,
      minZ: finalBox.min.z * 0.72,
      maxZ: finalBox.max.z * 0.72,
      y: Math.max(0.4, finalBox.min.y + 0.15)
    };

    this.activeGroup = root;
    this.raycastTargets = raycastTargets;
    this.dripBounds = dripBounds;
    this.scene.add(root);

    return { root, raycastTargets, dripBounds };
  }

  // Scales the shared trailer to the boat and lines it up with it
  _fitTrailer(trailer, job) {
    const tBox = new THREE.Box3().setFromObject(trailer);
    const tSize = new THREE.Vector3();
    tBox.getSize(tSize);
    const longestT = Math.max(tSize.x, tSize.z, 0.001);
    const tScale = (job.trailerScaleLength || 6.4) / longestT;
    trailer.scale.setScalar(tScale);

    // Align trailer long axis along Z
    if (tSize.x > tSize.z) {
      trailer.rotation.y = Math.PI / 2;
    }

    const scaledTBox = new THREE.Box3().setFromObject(trailer);
    const tCenter = new THREE.Vector3();
    scaledTBox.getCenter(tCenter);
    trailer.position.set(-tCenter.x, -scaledTBox.min.y, -tCenter.z);
  }

  // Scales a model to its job's size and seats it on the trailer or cradle
  _fitHero(model, job, yBaseOffset) {
    const rawBox = new THREE.Box3().setFromObject(model);
    const rawSize = new THREE.Vector3();
    rawBox.getSize(rawSize);

    let scale = 1;
    if (job.targetLength) {
      const longestHoriz = Math.max(rawSize.x, rawSize.z, 0.001);
      scale = job.targetLength / longestHoriz;
      // Align boat long axis along Z so it matches the boat trailer cleanly
      if (rawSize.x > rawSize.z) {
        model.rotation.y = Math.PI / 2;
      }
    } else if (job.targetHeight) {
      scale = job.targetHeight / Math.max(rawSize.y, 0.001);
    }

    model.scale.setScalar(scale);
    const scaledBox = new THREE.Box3().setFromObject(model);
    const center = new THREE.Vector3();
    scaledBox.getCenter(center);
    model.position.set(-center.x, yBaseOffset - scaledBox.min.y, -center.z);
  }

  _wrapModelMeshes(modelRoot, job, raycastTargets, opts) {
    const meshes = [];
    modelRoot.traverse((child) => {
      if (child.isMesh && child.geometry && child.geometry.attributes.uv) {
        child.castShadow = true;
        child.receiveShadow = true;
        meshes.push(child);
      }
    });

    meshes.forEach((mesh, idx) => {
      const oldMat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
      let label = opts.defaultLabel;
      if (meshes.length > 1) {
        const cleaned = (mesh.name || `${opts.defaultLabel} ${idx + 1}`)
          .replace(/[_-]+/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());
        label = cleaned;
      }

      if (oldMat?.map) oldMat.map.anisotropy = 4; // keeps paint sharp when you look along the hull
      const baseOpts = {
        color: oldMat?.color ? oldMat.color.clone() : new THREE.Color(0xffffff),
        map: oldMat?.map || null,
        normalMap: oldMat?.normalMap || null,
        roughnessMap: oldMat?.roughnessMap || null,
        metalnessMap: oldMat?.metalnessMap || null,
        aoMap: oldMat?.aoMap || null,
        roughness: oldMat?.roughness ?? 0.42,
        metalness: oldMat?.metalness ?? 0.12,
        clearcoat: opts.materialType === 'fiberglass' ? 0.65 : 0.12,
        clearcoatRoughness: opts.materialType === 'fiberglass' ? 0.1 : 0.25,
        porosity: opts.porosity
      };

      const surface = this.dirtSim.registerSurface(mesh, {
        id: `${opts.idPrefix}_${idx}`,
        label,
        materialType: opts.materialType,
        resolution: meshes.length <= 2 ? opts.resolution : 512,
        waterlineY: job.waterlineY,
        dirtStyle: opts.dirtStyle ?? job.dirtStyle,
        siltBase: opts.siltBase,
        crustBase: opts.crustBase,
        rewardShare: opts.rewardShare / Math.max(1, meshes.length),
        doneAt: job.isFirstJob ? 0.9 : undefined
      });

      // Track milestone chimes (25%, 50%, 75%) on large hero single-mesh vessels for constant reward feedback!
      if (!job.isFirstJob) surface.nextMilestone = 0.25;

      mesh.material = createWashableMaterial(baseOpts, surface, this.sharedUniforms);
      mesh.userData.washSurface = surface;
      raycastTargets.push(mesh);
    });
  }

  _loadCobblestonePavement(job) {
    const root = new THREE.Group();
    const raycastTargets = [];
    const loader = new THREE.TextureLoader();

    const diff = loader.load('./assets/textures/pavement/diff.jpg');
    const nor = loader.load('./assets/textures/pavement/nor_gl.jpg');
    const arm = loader.load('./assets/textures/pavement/arm.jpg');
    for (const t of [diff, nor, arm]) {
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(4, 4);
      t.anisotropy = 8;
    }
    diff.colorSpace = THREE.SRGBColorSpace;

    // 1. Main 8.2m x 8.2m Cobblestone Courtyard Slab (1024x1024 crisp GPU dirt mask!)
    const slabGeo = new THREE.PlaneGeometry(8.2, 8.2, 16, 16);
    slabGeo.rotateX(-Math.PI / 2);
    const slab = new THREE.Mesh(slabGeo);
    slab.position.set(0, 0.06, 0);
    slab.receiveShadow = true;
    root.add(slab);
    root.updateMatrixWorld(true);

    const slabSurface = this.dirtSim.registerSurface(slab, {
      id: `${job.id}_courtyard`,
      label: 'Cobblestone Courtyard Pavement',
      materialType: 'concrete',
      resolution: 1024,
      waterlineY: job.waterlineY,
      dirtStyle: job.dirtStyle,
      siltBase: job.siltBase,
      crustBase: job.crustBase,
      rewardShare: 1.5
    });
    slabSurface.nextMilestone = 0.25;
    slab.material = createWashableMaterial(
      {
        map: diff,
        normalMap: nor,
        normalScale: new THREE.Vector2(1.1, 1.1),
        roughnessMap: arm,
        aoMap: arm,
        roughness: 0.85,
        metalness: 0.0,
        clearcoat: 0.02,
        porosity: 0.65
      },
      slabSurface,
      this.sharedUniforms
    );
    slab.userData.washSurface = slabSurface;
    raycastTargets.push(slab);

    // 2. Raised Stone Perimeter Curb & Courtyard Bench Step (washable stone trim!)
    const curbGeo = new THREE.BoxGeometry(8.5, 0.22, 0.42);
    const curb = new THREE.Mesh(curbGeo);
    curb.position.set(0, 0.11, -4.25);
    curb.castShadow = true;
    curb.receiveShadow = true;
    root.add(curb);
    root.updateMatrixWorld(true);

    const curbSurface = this.dirtSim.registerSurface(curb, {
      id: `${job.id}_curb`,
      label: 'Stone Retaining Curb',
      materialType: 'concrete',
      resolution: 512,
      waterlineY: job.waterlineY,
      dirtStyle: 5,
      siltBase: 0.92,
      crustBase: 0.85,
      rewardShare: 0.5
    });
    curbSurface.nextMilestone = 0.5;
    curb.material = createWashableMaterial(
      {
        color: 0xa8a29e,
        roughness: 0.88,
        metalness: 0.0,
        clearcoat: 0.02,
        porosity: 0.6
      },
      curbSurface,
      this.sharedUniforms
    );
    curb.userData.washSurface = curbSurface;
    raycastTargets.push(curb);

    this.activeGroup = root;
    this.raycastTargets = raycastTargets;
    this.dripBounds = { minX: -3.8, maxX: 3.8, minZ: -3.8, maxZ: 3.8, y: 0.08 };
    this.scene.add(root);
    return Promise.resolve({ root, raycastTargets, dripBounds: this.dripBounds });
  }
}
