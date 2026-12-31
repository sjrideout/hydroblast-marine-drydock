import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/**
 * Coastal Dry-Dock Boatyard Environment
 * - Dynamic Time-of-Day Lighting Presets (Midday Pier, Golden Sunset, Marine Overcast, Night Floodlights)
 * - Poly Haven CC0 HDRIs (bell_park_pier_1k.hdr, alkantstrand_sunset_1k.hdr)
 * - Poly Haven CC0 anti_slip_concrete PBR slipway with real-time evaporating wet puddles
 * - Custom Gerstner-wave harbor ocean shader synchronized to active sun/sky palette
 * - Real CC0 dockside props: Poly Haven portable_generator pump rig, lifebuoy, Mint mooring bollards & wash bucket
 * - Animated coastal seagulls gliding over the harbor
 */

const OCEAN_VERT = /* glsl */ `
uniform float uTime;
varying vec3 vWorldPos;
varying vec3 vWaveNormal;

vec3 gerstner(vec2 pos, float steep, float wl, vec2 dir, float speed, inout vec3 tangent, inout vec3 binormal) {
  float k = 6.2831853 / wl;
  float c = sqrt(9.8 / k) * speed;
  vec2 d = normalize(dir);
  float f = k * (dot(d, pos) - c * uTime);
  float a = steep / k;

  tangent += vec3(
    -d.x * d.x * (steep * sin(f)),
     d.x * (steep * cos(f)),
    -d.x * d.y * (steep * sin(f))
  );
  binormal += vec3(
    -d.x * d.y * (steep * sin(f)),
     d.y * (steep * cos(f)),
    -d.y * d.y * (steep * sin(f))
  );
  return vec3(d.x * (a * cos(f)), a * sin(f), d.y * (a * cos(f)));
}

void main() {
  vec4 wp0 = modelMatrix * vec4(position, 1.0);
  vec3 t = vec3(1.0, 0.0, 0.0);
  vec3 b = vec3(0.0, 0.0, 1.0);
  vec3 disp = vec3(0.0);

  disp += gerstner(wp0.xz, 0.09, 9.5,  vec2(0.8, 0.5), 0.72, t, b);
  disp += gerstner(wp0.xz, 0.07, 5.2,  vec2(-0.4, 0.9), 0.85, t, b);
  disp += gerstner(wp0.xz, 0.05, 2.7,  vec2(0.3, -0.95), 0.95, t, b);
  disp += gerstner(wp0.xz, 0.035, 1.4, vec2(-0.85, -0.35), 1.05, t, b);

  vec3 wp = wp0.xyz + disp;
  vWorldPos = wp;
  vWaveNormal = normalize(cross(b, t));
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`;

const OCEAN_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyReflect;
uniform vec3 uDeepWater;
uniform vec3 uShallowTeal;
uniform vec3 uFogColor;
varying vec3 vWorldPos;
varying vec3 vWaveNormal;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}
float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  vec2 p = vWorldPos.xz;
  float r1 = noise2(p * 1.6 + vec2(uTime * 0.45, uTime * 0.25));
  float r2 = noise2(p * 3.8 - vec2(uTime * 0.35, -uTime * 0.52));
  vec3 N = normalize(vWaveNormal + vec3((r1 - 0.5) * 0.14, 0.0, (r2 - 0.5) * 0.14));

  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);
  vec3 H = normalize(L + V);

  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 4.2);

  float distToPier = max(abs(p.x) - 10.6, abs(p.y) - 10.6);
  float shallowFactor = 1.0 - smoothstep(0.0, 14.0, max(0.0, distToPier));
  vec3 waterCol = mix(uDeepWater, uShallowTeal, shallowFactor * 0.75);
  waterCol = mix(waterCol, uSkyReflect, clamp(0.14 + fresnel * 0.78, 0.0, 0.9));

  float spec = pow(max(dot(N, H), 0.0), 220.0) * 2.6 + pow(max(dot(N, H), 0.0), 28.0) * 0.22;
  waterCol += uSunColor * spec;

  float shoreWave = sin(distToPier * 3.5 - uTime * 2.6 + r1 * 3.0) * 0.5 + 0.5;
  float foam = (1.0 - smoothstep(0.0, 2.2, max(0.0, distToPier))) * smoothstep(0.35, 0.85, shoreWave * r2 + 0.35);
  vec3 foamTint = mix(vec3(0.92, 0.96, 0.99), uSunColor, 0.22);
  waterCol = mix(waterCol, foamTint, clamp(foam * 0.85, 0.0, 0.9));

  float dist = length(cameraPosition.xz - vWorldPos.xz);
  float fog = smoothstep(55.0, 175.0, dist);
  waterCol = mix(waterCol, uFogColor, fog);

  gl_FragColor = vec4(waterCol, 1.0);
}
`;

export const LIGHTING_PRESETS = {
  midday: {
    id: 'midday',
    label: 'Midday Pier',
    hdri: './assets/hdr/bell_park_pier_1k.hdr',
    sunDir: [0.58, 0.64, 0.50],
    sunColor: 0xfff5e4,
    sunIntensity: 2.65,
    hemiSky: 0xaad4f5,
    hemiGround: 0x3a4a52,
    hemiIntensity: 0.72,
    envIntensity: 0.92,
    bgIntensity: 0.95,
    fogColor: 0xc4d8e8,
    fogDensity: 0.0042,
    oceanDeep: [0.015, 0.09, 0.14],
    oceanShallow: [0.04, 0.22, 0.27],
    oceanSky: [0.56, 0.76, 0.92],
    oceanSun: [1.0, 0.96, 0.86],
    floodlights: 0.0
  },
  sunset: {
    id: 'sunset',
    label: 'Golden Sunset',
    hdri: './assets/hdr/alkantstrand_sunset_1k.hdr',
    sunDir: [-0.74, 0.24, -0.62],
    sunColor: 0xffa654,
    sunIntensity: 2.85,
    hemiSky: 0xf7b277,
    hemiGround: 0x2c2432,
    hemiIntensity: 0.62,
    envIntensity: 0.95,
    bgIntensity: 0.96,
    fogColor: 0xd99e74,
    fogDensity: 0.0048,
    oceanDeep: [0.03, 0.06, 0.11],
    oceanShallow: [0.09, 0.16, 0.19],
    oceanSky: [0.85, 0.56, 0.38],
    oceanSun: [1.0, 0.68, 0.35],
    floodlights: 0.25
  },
  overcast: {
    id: 'overcast',
    label: 'Marine Mist',
    hdri: './assets/hdr/bell_park_pier_1k.hdr',
    sunDir: [0.25, 0.82, 0.48],
    sunColor: 0xdbe7f2,
    sunIntensity: 1.35,
    hemiSky: 0xcbd5e1,
    hemiGround: 0x475569,
    hemiIntensity: 1.05,
    envIntensity: 0.72,
    bgIntensity: 0.68,
    fogColor: 0xb2c2cf,
    fogDensity: 0.0082,
    oceanDeep: [0.04, 0.09, 0.12],
    oceanShallow: [0.08, 0.16, 0.18],
    oceanSky: [0.64, 0.71, 0.77],
    oceanSun: [0.88, 0.92, 0.96],
    floodlights: 0.15
  },
  night: {
    id: 'night',
    label: 'Night Floodlights',
    hdri: './assets/hdr/alkantstrand_sunset_1k.hdr',
    sunDir: [-0.35, 0.52, -0.78],
    sunColor: 0x7aa2d8,
    sunIntensity: 0.42,
    hemiSky: 0x1e2e4a,
    hemiGround: 0x0a101a,
    hemiIntensity: 0.45,
    envIntensity: 0.20,
    bgIntensity: 0.12,
    fogColor: 0x0b1526,
    fogDensity: 0.0068,
    oceanDeep: [0.006, 0.018, 0.036],
    oceanShallow: [0.012, 0.04, 0.065],
    oceanSky: [0.12, 0.20, 0.34],
    oceanSun: [0.55, 0.72, 1.0],
    floodlights: 1.0
  }
};

export class DryDockEnvironment {
  constructor(scene, renderer, waterSystem) {
    this.scene = scene;
    this.renderer = renderer;
    this.waterSystem = waterSystem;
    this.sunDirection = new THREE.Vector3(0.58, 0.64, 0.50).normalize();
    this.groundMesh = null;
    this.oceanMat = null;
    this.hdriCache = new Map();
    this.floodLights = [];
    this.floodBulbMats = [];
    this.gulls = [];
    this.pumpOutletWorld = new THREE.Vector3(5.0, 0.38, 4.1);
    this.activePresetId = 'midday';

    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.pmrem.compileEquirectangularShader();
    this.rgbeLoader = new RGBELoader();

    this._setupLighting();
    this._buildSlipwayConcrete();
    this._buildHarborOcean();
    this._buildDockProps();
    this._buildFloodlightTowers();
    this._buildSeagulls();

    this.setLightingPreset('midday');
  }

  _setupLighting() {
    this.scene.fog = new THREE.FogExp2(0xc4d8e8, 0.0042);
    this.scene.background = new THREE.Color(0x9bc4e2);

    const sun = new THREE.DirectionalLight(0xfff5e4, 2.65);
    sun.position.copy(this.sunDirection).multiplyScalar(22);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 52;
    const d = 11.5;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.00045;
    sun.shadow.normalBias = 0.018;
    this.scene.add(sun);
    this.sunLight = sun;

    this.hemiLight = new THREE.HemisphereLight(0xaad4f5, 0x3a4a52, 0.72);
    this.scene.add(this.hemiLight);
  }

  setLightingPreset(presetId) {
    const p = LIGHTING_PRESETS[presetId] || LIGHTING_PRESETS.midday;
    this.activePresetId = p.id;

    this.sunDirection.set(p.sunDir[0], p.sunDir[1], p.sunDir[2]).normalize();
    this.sunLight.position.copy(this.sunDirection).multiplyScalar(22);
    this.sunLight.color.setHex(p.sunColor);
    this.sunLight.intensity = p.sunIntensity;

    this.hemiLight.color.setHex(p.hemiSky);
    this.hemiLight.groundColor.setHex(p.hemiGround);
    this.hemiLight.intensity = p.hemiIntensity;

    this.scene.fog.color.setHex(p.fogColor);
    this.scene.fog.density = p.fogDensity;
    this.scene.environmentIntensity = p.envIntensity;
    this.scene.backgroundIntensity = p.bgIntensity;

    if (this.oceanMat) {
      this.oceanMat.uniforms.uSunDir.value.copy(this.sunDirection);
      this.oceanMat.uniforms.uSunColor.value.setRGB(...p.oceanSun);
      this.oceanMat.uniforms.uSkyReflect.value.setRGB(...p.oceanSky);
      this.oceanMat.uniforms.uDeepWater.value.setRGB(...p.oceanDeep);
      this.oceanMat.uniforms.uShallowTeal.value.setRGB(...p.oceanShallow);
      const fc = new THREE.Color(p.fogColor);
      this.oceanMat.uniforms.uFogColor.value.setRGB(fc.r, fc.g, fc.b);
    }

    if (this.waterSystem && this.waterSystem.setSunDirection) {
      this.waterSystem.setSunDirection(this.sunDirection, p.oceanSun);
    }

    for (const fl of this.floodLights) {
      fl.intensity = p.floodlights * 58.0;
    }
    for (const mat of this.floodBulbMats) {
      mat.emissiveIntensity = p.floodlights > 0.05 ? 3.2 * p.floodlights : 0.05;
    }

    this._loadHDRI(p.hdri, p);
  }

  _loadHDRI(url, preset) {
    const cached = this.hdriCache.get(url);
    if (cached) {
      this.scene.environment = cached.envTex;
      this.scene.background = cached.rawTex;
      this.scene.backgroundBlurriness = preset.id === 'overcast' ? 0.18 : 0.04;
      return;
    }

    this.rgbeLoader.load(
      url,
      (hdrTex) => {
        hdrTex.mapping = THREE.EquirectangularReflectionMapping;
        const envRT = this.pmrem.fromEquirectangular(hdrTex);
        this.hdriCache.set(url, { rawTex: hdrTex, envTex: envRT.texture });
        if (LIGHTING_PRESETS[this.activePresetId]?.hdri === url) {
          this.scene.environment = envRT.texture;
          this.scene.background = hdrTex;
          this.scene.backgroundBlurriness = this.activePresetId === 'overcast' ? 0.18 : 0.04;
        }
      },
      undefined,
      () => {}
    );
  }

  _buildSlipwayConcrete() {
    const texLoader = new THREE.TextureLoader();
    const diff = texLoader.load('./assets/textures/concrete/diff.jpg');
    const nor = texLoader.load('./assets/textures/concrete/nor_gl.jpg');
    const arm = texLoader.load('./assets/textures/concrete/arm.jpg');

    for (const t of [diff, nor, arm]) {
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(7, 7);
      t.anisotropy = 8;
    }
    diff.colorSpace = THREE.SRGBColorSpace;

    const concreteMat = new THREE.MeshPhysicalMaterial({
      map: diff,
      normalMap: nor,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: arm,
      aoMap: arm,
      roughness: 0.92,
      metalness: 0.0,
      clearcoat: 0.01,
      clearcoatRoughness: 0.04
    });

    concreteMat.onBeforeCompile = (shader) => {
      shader.uniforms.uPuddleMap = { value: this.waterSystem.puddleTexture };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vSlipWorldPos;')
        .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvSlipWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');

      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform sampler2D uPuddleMap;\nvarying vec3 vSlipWorldPos;')
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
           vec2 pUv = (vSlipWorldPos.xz + 10.0) / 20.0;
           float slipWet = 0.0;
           if (pUv.x >= 0.0 && pUv.x <= 1.0 && pUv.y >= 0.0 && pUv.y <= 1.0) {
             slipWet = texture2D(uPuddleMap, pUv).r;
           }
           diffuseColor.rgb *= mix(1.0, 0.44, smoothstep(0.03, 0.72, slipWet));`
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
           roughnessFactor = mix(roughnessFactor, 0.045, smoothstep(0.10, 0.75, slipWet));`
        )
        .replace(
          '#include <lights_physical_fragment>',
          `#include <lights_physical_fragment>
           #ifdef USE_CLEARCOAT
             float puddleMirror = smoothstep(0.18, 0.72, slipWet);
             material.clearcoat = puddleMirror;
             material.clearcoatRoughness = mix(0.25, 0.025, puddleMirror);
           #endif`
        );
    };

    const padGeo = new THREE.BoxGeometry(20, 1.3, 20);
    const pad = new THREE.Mesh(padGeo, concreteMat);
    pad.position.set(0, -0.65, 0);
    pad.receiveShadow = true;
    pad.name = 'slipway_concrete';
    this.scene.add(pad);
    this.groundMesh = pad;

    const rampGeo = new THREE.BoxGeometry(10, 0.5, 9.5);
    const ramp = new THREE.Mesh(rampGeo, concreteMat);
    ramp.position.set(0, -0.78, -13.6);
    ramp.rotation.x = 0.14;
    ramp.receiveShadow = true;
    this.scene.add(ramp);

    const grateMat = new THREE.MeshStandardMaterial({ color: 0x333b44, roughness: 0.55, metalness: 0.8 });
    const grate = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.02, 11.5), grateMat);
    grate.position.set(0, 0.005, 0);
    grate.receiveShadow = true;
    this.scene.add(grate);
  }

  _buildHarborOcean() {
    const oceanGeo = new THREE.PlaneGeometry(360, 360, 64, 64);
    oceanGeo.rotateX(-Math.PI / 2);
    this.oceanMat = new THREE.ShaderMaterial({
      vertexShader: OCEAN_VERT,
      fragmentShader: OCEAN_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uSunDir: { value: this.sunDirection.clone() },
        uSunColor: { value: new THREE.Vector3(1.0, 0.96, 0.86) },
        uSkyReflect: { value: new THREE.Vector3(0.56, 0.76, 0.92) },
        uDeepWater: { value: new THREE.Vector3(0.015, 0.09, 0.14) },
        uShallowTeal: { value: new THREE.Vector3(0.04, 0.22, 0.27) },
        uFogColor: { value: new THREE.Vector3(0.77, 0.85, 0.91) }
      }
    });
    const ocean = new THREE.Mesh(oceanGeo, this.oceanMat);
    ocean.position.y = -1.18;
    this.scene.add(ocean);
  }

  _buildDockProps() {
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c4734, roughness: 0.9, metalness: 0.02 });
    const weatheredWoodMat = new THREE.MeshStandardMaterial({ color: 0x4a3d31, roughness: 0.94 });
    const ropeMat = new THREE.MeshStandardMaterial({ color: 0xb99c6b, roughness: 0.95 });

    const beamCoords = [
      [0, 0.14, 9.85, 20, 0.28, 0.3],
      [9.85, 0.14, 0, 0.3, 0.28, 20],
      [-9.85, 0.14, 0, 0.3, 0.28, 20],
      [-7.5, 0.14, -9.85, 5, 0.28, 0.3],
      [7.5, 0.14, -9.85, 5, 0.28, 0.3]
    ];
    for (const [x, y, z, w, h, d] of beamCoords) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), weatheredWoodMat);
      b.position.set(x, y, z);
      b.castShadow = true;
      b.receiveShadow = true;
      this.scene.add(b);
    }

    const pilingPositions = [
      [-10.4, -10.4], [10.4, -10.4], [-10.4, 10.4], [10.4, 10.4],
      [-10.4, -3.5], [-10.4, 3.5], [10.4, -3.5], [10.4, 3.5],
      [-5.3, -10.4], [5.3, -10.4], [-5.3, -17.0], [5.3, -17.0]
    ];
    const pilingGeo = new THREE.CylinderGeometry(0.24, 0.27, 3.9, 14);
    for (const [px, pz] of pilingPositions) {
      const piling = new THREE.Mesh(pilingGeo, woodMat);
      piling.position.set(px, 0.2, pz);
      piling.castShadow = true;
      piling.receiveShadow = true;
      this.scene.add(piling);

      if (Math.abs(px) > 10 && Math.abs(pz) < 5) {
        const coil = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.045, 8, 20), ropeMat);
        coil.position.set(px, 1.35, pz);
        coil.rotation.x = Math.PI / 2;
        this.scene.add(coil);
      }
    }

    const gltfLoader = new GLTFLoader();

    // 1. Real CC0 Harbor Mooring Bollards
    gltfLoader.load(
      './assets/models/props/mooring_bollard.glb',
      (gltf) => {
        const template = gltf.scene;
        const bBox = new THREE.Box3().setFromObject(template);
        const bSize = new THREE.Vector3();
        bBox.getSize(bSize);
        const scale = 0.72 / Math.max(bSize.y, 0.001);
        template.scale.setScalar(scale);
        const sBox = new THREE.Box3().setFromObject(template);

        for (const [bx, bz] of [[-8.6, 8.6], [8.6, 8.6], [-5.8, -8.8], [5.8, -8.8]]) {
          const bol = template.clone(true);
          bol.position.set(bx, -sBox.min.y, bz);
          bol.traverse((c) => {
            if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; }
          });
          this.scene.add(bol);
        }
      },
      undefined,
      () => {}
    );

    // 2. Real Photorealistic Poly Haven CC0 Gas Pressure-Washer Pump Unit (portable_generator)
    gltfLoader.load(
      './assets/models/portable_generator/portable_generator_1k.gltf',
      (gltf) => {
        const rig = gltf.scene;
        const box = new THREE.Box3().setFromObject(rig);
        const size = new THREE.Vector3();
        box.getSize(size);
        const scale = 0.88 / Math.max(size.y, 0.001);
        rig.scale.setScalar(scale);
        const sBox = new THREE.Box3().setFromObject(rig);
        rig.position.set(5.4, -sBox.min.y, 4.4);
        rig.rotation.y = -0.85;
        rig.traverse((c) => {
          if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; }
        });
        this.scene.add(rig);
        this.pumpOutletWorld.set(4.95, 0.34, 4.05);
      },
      undefined,
      () => {}
    );

    // 3. Real CC0 Boatyard Wash Bucket sitting next to the pressure washer rig
    gltfLoader.load(
      './assets/models/props/wash_bucket.glb',
      (gltf) => {
        const bucket = gltf.scene;
        const box = new THREE.Box3().setFromObject(bucket);
        const size = new THREE.Vector3();
        box.getSize(size);
        bucket.scale.setScalar(0.36 / Math.max(size.y, 0.001));
        const sBox = new THREE.Box3().setFromObject(bucket);
        bucket.position.set(4.55, -sBox.min.y, 5.15);
        bucket.traverse((c) => {
          if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; }
        });
        this.scene.add(bucket);
      },
      undefined,
      () => {}
    );

    // 4. Poly Haven CC0 Lifebuoy hung on a pier piling
    gltfLoader.load(
      './assets/models/lifebuoy/lifebuoy_1k.gltf',
      (gltf) => {
        const buoy = gltf.scene;
        buoy.scale.setScalar(1.05);
        buoy.position.set(10.12, 1.38, -3.5);
        buoy.rotation.y = -Math.PI / 2;
        buoy.traverse((c) => {
          if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; }
        });
        this.scene.add(buoy);
      },
      undefined,
      () => {}
    );
  }

  _buildFloodlightTowers() {
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.78 });
    const housingMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.6 });

    for (const [fx, fz] of [[-8.9, -4.5], [8.9, 5.2]]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 5.4, 10), poleMat);
      pole.position.set(fx, 2.7, fz);
      pole.castShadow = true;
      this.scene.add(pole);

      const head = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.28, 0.22), housingMat);
      head.position.set(fx, 5.42, fz);
      head.lookAt(0, 1.5, 0);
      this.scene.add(head);

      const bulbMat = new THREE.MeshStandardMaterial({
        color: 0xfff3d1,
        emissive: 0xffd58a,
        emissiveIntensity: 0.05
      });
      const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.20), bulbMat);
      lens.position.set(0, 0, 0.115);
      head.add(lens);
      this.floodBulbMats.push(bulbMat);

      const spot = new THREE.SpotLight(0xffe9c4, 0, 26, Math.PI / 3.2, 0.55, 1.35);
      spot.position.set(fx, 5.3, fz);
      spot.target.position.set(0, 1.2, 0);
      this.scene.add(spot);
      this.scene.add(spot.target);
      this.floodLights.push(spot);
    }
  }

  _buildSeagulls() {
    // Graceful circling harbor seagulls high above the dry-dock pier
    const wingMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.6 });
    const wingGeo = new THREE.BoxGeometry(0.48, 0.02, 0.14);

    for (let i = 0; i < 6; i++) {
      const bird = new THREE.Group();
      const body = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.34, 6).rotateX(Math.PI / 2), bodyMat);
      bird.add(body);

      const leftWingPivot = new THREE.Group();
      const lw = new THREE.Mesh(wingGeo, wingMat);
      lw.position.x = -0.24;
      leftWingPivot.add(lw);

      const rightWingPivot = new THREE.Group();
      const rw = new THREE.Mesh(wingGeo, wingMat);
      rw.position.x = 0.24;
      rightWingPivot.add(rw);

      bird.add(leftWingPivot, rightWingPivot);
      this.scene.add(bird);

      this.gulls.push({
        group: bird,
        leftWing: leftWingPivot,
        rightWing: rightWingPivot,
        radius: 16 + i * 5.5,
        height: 9.5 + (i % 3) * 3.8,
        speed: 0.16 + (i % 3) * 0.045,
        phase: i * 1.25,
        flapSpeed: 4.5 + (i % 2) * 1.4
      });
    }
  }

  getPumpOutletWorldPos() {
    return this.pumpOutletWorld;
  }

  setWasherColor() {
    // Preserved as no-op compatibility hook now that dockside unit is a photorealistic CC0 generator
  }

  update(elapsedTime) {
    if (this.oceanMat) {
      this.oceanMat.uniforms.uTime.value = elapsedTime;
    }

    for (let i = 0; i < this.gulls.length; i++) {
      const g = this.gulls[i];
      const ang = elapsedTime * g.speed + g.phase;
      const x = Math.cos(ang) * g.radius;
      const z = Math.sin(ang) * g.radius - 10;
      const y = g.height + Math.sin(elapsedTime * 0.9 + g.phase) * 0.85;
      g.group.position.set(x, y, z);
      g.group.rotation.y = -ang;
      g.group.rotation.z = 0.18; // Graceful coastal banking

      // Alternating gliding & gentle flapping cycles
      const glideCycle = Math.sin(elapsedTime * 0.55 + g.phase);
      const flap = glideCycle > 0.15 ? Math.sin(elapsedTime * g.flapSpeed + g.phase) * 0.45 : 0.08;
      g.leftWing.rotation.z = flap;
      g.rightWing.rotation.z = -flap;
    }
  }
}
