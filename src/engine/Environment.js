import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { createDracoGLTFLoader } from './createGltfLoader.js';

/**
 * Photorealistic Coastal Dry-Dock Boatyard Environment
 * - Poly Haven CC0 concrete_floor_worn_001 PBR concrete with anti-tiling shader,
 *   saw-cut expansion joints, weathered yellow safety wash-bay striping, tidal algae/salt crust,
 *   and real-time mirror-reflective evaporating runoff puddles
 * - Correctly downward-sloping boat launch ramp entering the harbor ocean with submerged seawall skirt
 * - Recessed galvanized slotted iron trench drain with procedural PBR slots
 * - Poly Haven CC0 weathered_brown_planks PBR timber pilings (instanced), galvanized piling caps,
 *   multi-turn hemp mooring wraps, elevated timber bull-rails, and wooden finger pier boardwalk
 * - Real CC0 dockside props: portable_generator, wash_bucket, mooring_bollard, lifebuoy,
 *   Poly Haven wooden_crate_01, and Barrel_01 steel drums
 * - Frustum-culled props & on-demand floodlight SpotLight toggling for >= 45 FPS performance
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

  disp += gerstner(wp0.xz, 0.085, 9.5,  vec2(0.8, 0.5), 0.72, t, b);
  disp += gerstner(wp0.xz, 0.065, 5.2,  vec2(-0.4, 0.9), 0.85, t, b);
  disp += gerstner(wp0.xz, 0.045, 2.7,  vec2(0.3, -0.95), 0.95, t, b);
  disp += gerstner(wp0.xz, 0.030, 1.4, vec2(-0.85, -0.35), 1.05, t, b);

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

float sdBox2(vec2 p, vec2 b) {
  vec2 d = abs(p) - b;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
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

  // Distance to main pier, boat ramp, and wooden finger pier for accurate shoreline foam & teal shallows
  float dMain = sdBox2(p, vec2(10.3, 10.3));
  float dRamp = sdBox2(p - vec2(0.0, -14.2), vec2(5.1, 4.4));
  float dFinger = sdBox2(p - vec2(-6.5, -14.4), vec2(1.35, 4.6));
  float distToPier = min(dMain, min(dRamp, dFinger));

  float shallowFactor = 1.0 - smoothstep(0.0, 14.0, max(0.0, distToPier));
  vec3 waterCol = mix(uDeepWater, uShallowTeal, shallowFactor * 0.78);
  waterCol = mix(waterCol, uSkyReflect, clamp(0.14 + fresnel * 0.78, 0.0, 0.9));

  float spec = pow(max(dot(N, H), 0.0), 220.0) * 2.6 + pow(max(dot(N, H), 0.0), 28.0) * 0.22;
  waterCol += uSunColor * spec;

  float shoreWave = sin(distToPier * 3.6 - uTime * 2.5 + r1 * 3.2) * 0.5 + 0.5;
  float foam = (1.0 - smoothstep(-0.3, 2.0, distToPier)) * smoothstep(0.36, 0.86, shoreWave * r2 + 0.36);
  vec3 foamTint = mix(vec3(0.92, 0.96, 0.99), uSunColor, 0.22);
  waterCol = mix(waterCol, foamTint, clamp(foam * 0.84, 0.0, 0.9));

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
    fogDensity: 0.0040,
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
    fogDensity: 0.0046,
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
    fogDensity: 0.0080,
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
    fogDensity: 0.0066,
    oceanDeep: [0.006, 0.018, 0.036],
    oceanShallow: [0.012, 0.04, 0.065],
    oceanSky: [0.12, 0.20, 0.34],
    oceanSun: [0.55, 0.72, 1.0],
    floodlights: 1.0
  }
};

function createSlottedDrainTextures() {
  const w = 256;
  const h = 512;

  const colCanvas = document.createElement('canvas');
  colCanvas.width = w;
  colCanvas.height = h;
  const ctx = colCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = w;
  roughCanvas.height = h;
  const rCtx = roughCanvas.getContext('2d');

  // Galvanized steel frame background
  ctx.fillStyle = '#5c6670';
  ctx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#dcdcdc';
  bCtx.fillRect(0, 0, w, h);
  rCtx.fillStyle = '#707070';
  rCtx.fillRect(0, 0, w, h);

  // Subtle galvanized metal grain & mild rust streaks
  for (let i = 0; i < 1400; i++) {
    const gx = Math.random() * w;
    const gy = Math.random() * h;
    const gs = 1 + Math.random() * 4;
    const v = 74 + Math.floor(Math.random() * 38);
    ctx.fillStyle = `rgb(${v},${v + 5},${v + 10})`;
    ctx.fillRect(gx, gy, gs, gs);
  }
  ctx.fillStyle = 'rgba(112, 66, 36, 0.18)';
  for (let i = 0; i < 16; i++) {
    ctx.fillRect(Math.random() * w, Math.random() * h, 14 + Math.random() * 26, 4 + Math.random() * 14);
  }

  // Side flange rails
  ctx.fillStyle = '#78828c';
  ctx.fillRect(0, 0, 20, h);
  ctx.fillRect(w - 20, 0, 20, h);
  bCtx.fillStyle = '#ffffff';
  bCtx.fillRect(0, 0, 20, h);
  bCtx.fillRect(w - 20, 0, 20, h);

  // Center spine bar
  ctx.fillStyle = '#68737e';
  ctx.fillRect(w * 0.5 - 10, 0, 20, h);
  bCtx.fillStyle = '#f0f0f0';
  bCtx.fillRect(w * 0.5 - 10, 0, 20, h);

  // Recessed dark drainage slots (2 columns of 16 crisp slots per tile)
  const rows = 16;
  const rowH = h / rows;
  for (let r = 0; r < rows; r++) {
    const sy = r * rowH + 6;
    const sh = rowH - 12;
    for (const sx of [28, w * 0.5 + 16]) {
      const sw = w * 0.5 - 44;
      // Dark interior trench water shadow
      ctx.fillStyle = '#0c1218';
      ctx.fillRect(sx, sy, sw, sh);
      // Slight inner bevel highlight on bottom edge of slot
      ctx.fillStyle = '#39424b';
      ctx.fillRect(sx, sy + sh - 2, sw, 2);

      bCtx.fillStyle = '#0a0a0a';
      bCtx.fillRect(sx, sy, sw, sh);

      rCtx.fillStyle = '#1a1a1a'; // Wet glossy dark water inside slot
      rCtx.fillRect(sx, sy, sw, sh);
    }
  }

  // Bolt heads along grate section seams
  for (const by of [12, h - 12]) {
    for (const bx of [10, w - 10]) {
      ctx.fillStyle = '#3a4148';
      ctx.beginPath();
      ctx.arc(bx, by, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const map = new THREE.CanvasTexture(colCanvas);
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  for (const t of [map, bumpMap, roughnessMap]) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1, 14);
    t.anisotropy = 8;
  }
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, bumpMap, roughnessMap };
}

function createRopeTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#8b7350';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = -128; i < 256; i += 10) {
    ctx.strokeStyle = 'rgba(54, 42, 26, 0.55)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 64, 128);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(182, 158, 118, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(i + 4, 0);
    ctx.lineTo(i + 68, 128);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class DryDockEnvironment {
  constructor(scene, renderer, waterSystem, onStaticSceneChanged) {
    this.scene = scene;
    this.renderer = renderer;
    this.waterSystem = waterSystem;
    this.onStaticSceneChanged = onStaticSceneChanged || null;
    this.sunDirection = new THREE.Vector3(0.58, 0.64, 0.50).normalize();
    this.groundMesh = null;
    this.oceanMat = null;
    this.hdriCache = new Map();
    this.floodLights = [];
    this.floodBulbMats = [];
    this.gulls = [];
    this.cullableProps = [];
    this.pumpOutletWorld = new THREE.Vector3(5.0, 0.38, 4.1);
    this.activePresetId = 'midday';

    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.pmrem.compileEquirectangularShader();
    this.rgbeLoader = new RGBELoader();
    this.texLoader = new THREE.TextureLoader();

    this._setupLighting();
    this._buildDockWoodMaterials();
    this._buildSlipwayConcrete();
    this._buildHarborOcean();
    this._buildPierTimberAndFingerDock();
    this._buildDockProps();
    this._buildFloodlightTowers();
    this._buildSeagulls();

    this.setLightingPreset('midday');
  }

  _requestShadowRefresh() {
    if (this.onStaticSceneChanged) this.onStaticSceneChanged();
  }

  _setupLighting() {
    this.scene.fog = new THREE.FogExp2(0xc4d8e8, 0.0040);
    this.scene.background = new THREE.Color(0x9bc4e2);

    const isMobile = window.innerWidth <= 900;
    const shadowRes = isMobile ? 1024 : 2048;

    const sun = new THREE.DirectionalLight(0xfff5e4, 2.65);
    sun.position.copy(this.sunDirection).multiplyScalar(22);
    sun.castShadow = true;
    sun.shadow.mapSize.set(shadowRes, shadowRes);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 52;
    const d = 12.2;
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
      this.oceanMat.uniforms.uSunColor.value.set(...p.oceanSun);
      this.oceanMat.uniforms.uSkyReflect.value.set(...p.oceanSky);
      this.oceanMat.uniforms.uDeepWater.value.set(...p.oceanDeep);
      this.oceanMat.uniforms.uShallowTeal.value.set(...p.oceanShallow);
      const fc = new THREE.Color(p.fogColor);
      this.oceanMat.uniforms.uFogColor.value.set(fc.r, fc.g, fc.b);
    }

    if (this.waterSystem && this.waterSystem.setSunDirection) {
      this.waterSystem.setSunDirection(this.sunDirection, p.oceanSun);
    }

    // Performance win: disable SpotLight evaluation completely during daytime!
    const lightsActive = p.floodlights > 0.04;
    for (const fl of this.floodLights) {
      fl.visible = lightsActive;
      fl.intensity = p.floodlights * 58.0;
    }
    for (const mat of this.floodBulbMats) {
      mat.emissiveIntensity = lightsActive ? 3.4 * p.floodlights : 0.05;
    }

    this._loadHDRI(p.hdri, p);
    this._requestShadowRefresh();
  }

  _loadHDRI(url, preset) {
    const cached = this.hdriCache.get(url);
    if (cached) {
      this.scene.environment = cached.envTex;
      this.scene.background = cached.rawTex;
      this.scene.backgroundBlurriness = preset.id === 'overcast' ? 0.16 : 0.025;
      return;
    }
    if (this._loadingHdris?.has(url)) return;
    if (!this._loadingHdris) this._loadingHdris = new Set();
    this._loadingHdris.add(url);

    this.rgbeLoader.load(
      url,
      (hdrTex) => {
        this._loadingHdris.delete(url);
        hdrTex.mapping = THREE.EquirectangularReflectionMapping;
        const envRT = this.pmrem.fromEquirectangular(hdrTex);
        this.hdriCache.set(url, { rawTex: hdrTex, envTex: envRT.texture });
        if (LIGHTING_PRESETS[this.activePresetId]?.hdri === url) {
          this.scene.environment = envRT.texture;
          this.scene.background = hdrTex;
          this.scene.backgroundBlurriness = this.activePresetId === 'overcast' ? 0.16 : 0.025;
        }
      },
      undefined,
      () => {
        this._loadingHdris.delete(url);
      }
    );
  }

  prewarmHDRIs() {
    const uniqueUrls = new Set(Object.values(LIGHTING_PRESETS).map((p) => p.hdri));
    for (const url of uniqueUrls) {
      if (this.hdriCache.has(url) || this._loadingHdris?.has(url)) continue;
      if (!this._loadingHdris) this._loadingHdris = new Set();
      this._loadingHdris.add(url);
      this.rgbeLoader.load(
        url,
        (hdrTex) => {
          this._loadingHdris.delete(url);
          hdrTex.mapping = THREE.EquirectangularReflectionMapping;
          const envRT = this.pmrem.fromEquirectangular(hdrTex);
          this.hdriCache.set(url, { rawTex: hdrTex, envTex: envRT.texture });
          if (LIGHTING_PRESETS[this.activePresetId]?.hdri === url) {
            this.scene.environment = envRT.texture;
            this.scene.background = hdrTex;
            this.scene.backgroundBlurriness = this.activePresetId === 'overcast' ? 0.16 : 0.025;
          }
        },
        undefined,
        () => {
          this._loadingHdris.delete(url);
        }
      );
    }
  }

  _buildDockWoodMaterials() {
    const loadSet = (rx, ry) => {
      const diff = this.texLoader.load('./assets/textures/dock_wood/diff.jpg');
      const nor = this.texLoader.load('./assets/textures/dock_wood/nor_gl.jpg');
      const arm = this.texLoader.load('./assets/textures/dock_wood/arm.jpg');
      for (const t of [diff, nor, arm]) {
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(rx, ry);
        t.anisotropy = 8;
      }
      diff.colorSpace = THREE.SRGBColorSpace;
      return { diff, nor, arm };
    };

    // Pilings timber with dark soaked tidal moss base shader
    const pTex = loadSet(2.0, 2.2);
    this.pilingMat = new THREE.MeshStandardMaterial({
      map: pTex.diff,
      normalMap: pTex.nor,
      normalScale: new THREE.Vector2(1.15, 1.15),
      roughnessMap: pTex.arm,
      aoMap: pTex.arm,
      roughness: 0.92,
      metalness: 0.02,
      color: 0xb8a38c
    });
    this.pilingMat.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vWoodWPos;')
        .replace(
          '#include <worldpos_vertex>',
          `#include <worldpos_vertex>
           vec4 wPosPiling = vec4(transformed, 1.0);
           #ifdef USE_INSTANCING
             wPosPiling = instanceMatrix * wPosPiling;
           #endif
           wPosPiling = modelMatrix * wPosPiling;
           vWoodWPos = wPosPiling.xyz;`
        );
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vWoodWPos;')
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
           // Dark water-soaked tidal fouling & green marine moss near harbor waterline
           float tideSoak = smoothstep(-0.05, -0.95, vWoodWPos.y);
           float mossBand = smoothstep(-0.20, -0.82, vWoodWPos.y) * smoothstep(-1.45, -0.92, vWoodWPos.y);
           diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.34, tideSoak);
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.08, 0.16, 0.07), mossBand * 0.72);
           // Sun-bleached driftwood silvering near piling top
           float sunBleach = smoothstep(1.15, 2.05, vWoodWPos.y);
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.54, 0.51, 0.46), sunBleach * 0.34);`
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
           float tideWetR = smoothstep(-0.05, -0.85, vWoodWPos.y);
           roughnessFactor = mix(roughnessFactor, 0.24, tideWetR * 0.75);`
        );
    };

    // Decking & bull-rail planks
    const dTex = loadSet(2.2, 4.5);
    this.deckWoodMat = new THREE.MeshStandardMaterial({
      map: dTex.diff,
      normalMap: dTex.nor,
      normalScale: new THREE.Vector2(1.0, 1.0),
      roughnessMap: dTex.arm,
      aoMap: dTex.arm,
      roughness: 0.90,
      metalness: 0.02,
      color: 0xc5b59f
    });

    const bTex = loadSet(5.0, 0.5);
    this.beamWoodMat = new THREE.MeshStandardMaterial({
      map: bTex.diff,
      normalMap: bTex.nor,
      normalScale: new THREE.Vector2(1.05, 1.05),
      roughnessMap: bTex.arm,
      aoMap: bTex.arm,
      roughness: 0.92,
      metalness: 0.02,
      color: 0xa99680
    });
  }

  _buildSlipwayConcrete() {
    const diff = this.texLoader.load('./assets/textures/concrete_slab/diff.jpg');
    const nor = this.texLoader.load('./assets/textures/concrete_slab/nor_gl.jpg');
    const arm = this.texLoader.load('./assets/textures/concrete_slab/arm.jpg');

    for (const t of [diff, nor, arm]) {
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(4.5, 4.5);
      t.anisotropy = 8;
    }
    diff.colorSpace = THREE.SRGBColorSpace;

    const concreteMat = new THREE.MeshPhysicalMaterial({
      map: diff,
      normalMap: nor,
      normalScale: new THREE.Vector2(0.95, 0.95),
      roughnessMap: arm,
      aoMap: arm,
      color: 0xd9d7d0,
      roughness: 0.90,
      metalness: 0.0,
      clearcoat: 0.01,
      clearcoatRoughness: 0.04
    });

    concreteMat.onBeforeCompile = (shader) => {
      shader.uniforms.uPuddleMap = { value: this.waterSystem.puddleTexture };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vSlipWorldPos;\nvarying vec3 vSlipWorldNorm;')
        .replace(
          '#include <worldpos_vertex>',
          `#include <worldpos_vertex>
           vSlipWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
           vSlipWorldNorm = normalize(mat3(modelMatrix) * objectNormal);`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
           uniform sampler2D uPuddleMap;
           varying vec3 vSlipWorldPos;
           varying vec3 vSlipWorldNorm;
           float cHash21(vec2 p) {
             p = fract(p * vec2(127.1, 311.7));
             p += dot(p, p + 19.19);
             return fract(p.x * p.y);
           }
           float cNoise2(vec2 p) {
             vec2 i = floor(p);
             vec2 f = fract(p);
             f = f * f * (3.0 - 2.0 * f);
             return mix(
               mix(cHash21(i), cHash21(i + vec2(1.0, 0.0)), f.x),
               mix(cHash21(i + vec2(0.0, 1.0)), cHash21(i + vec2(1.0, 1.0)), f.x),
               f.y
             );
           }`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
           // 1. Macro world-space anti-tiling weathering variation (zero visible texture repeat!)
           float macro1 = cNoise2(vSlipWorldPos.xz * 0.24 + vec2(4.2, 1.7));
           float macro2 = cNoise2(vSlipWorldPos.xz * 0.72 - vec2(2.1, 6.4));
           float wear = macro1 * 0.65 + macro2 * 0.35;
           diffuseColor.rgb *= mix(0.84, 1.08, wear);
           // Subtle warm oil/rust/salt tonal patches near center wash bay
           float bayStain = exp(-dot(vSlipWorldPos.xz * vec2(0.18, 0.14), vSlipWorldPos.xz * vec2(0.18, 0.14)));
           diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.86, 0.84, 0.78), bayStain * 0.42 * macro2);

           float isTopFace = smoothstep(0.65, 0.92, vSlipWorldNorm.y);
           float onMainPad = step(-9.95, vSlipWorldPos.z) * step(vSlipWorldPos.z, 9.95) * step(-9.95, vSlipWorldPos.x) * step(vSlipWorldPos.x, 9.95);

           // 2. Authentic saw-cut poured concrete expansion joints every 4.0 meters
           if (isTopFace > 0.5 && onMainPad > 0.5) {
             vec2 grid = abs(fract((vSlipWorldPos.xz + 2.0) * 0.25) - 0.5) * 4.0;
             float jointDist = min(grid.x, grid.y);
             float jointLine = 1.0 - smoothstep(0.008, 0.028, jointDist);
             diffuseColor.rgb *= mix(1.0, 0.46, jointLine * 0.82);

             // 3. Weathered maritime safety-yellow painted wash-bay perimeter lines (chipped by concrete wear!)
             float ax = abs(vSlipWorldPos.x);
             float az = abs(vSlipWorldPos.z);
             float lineX = (1.0 - smoothstep(0.055, 0.078, abs(ax - 4.75))) * step(az, 5.85);
             float lineZ = (1.0 - smoothstep(0.055, 0.078, abs(az - 5.80))) * step(ax, 4.82);
             // Leave open entrance along launch ramp side at z = -5.80 between x = -2.8..2.8
             if (vSlipWorldPos.z < -5.5 && ax < 2.8) lineZ = 0.0;
             float paintMask = max(lineX, lineZ);
             float chipNoise = cNoise2(vSlipWorldPos.xz * 6.5) * 0.6 + cNoise2(vSlipWorldPos.xz * 19.0) * 0.4;
             float wornPaint = paintMask * smoothstep(0.32, 0.68, chipNoise);
             vec3 safetyYellow = vec3(0.76, 0.58, 0.14);
             diffuseColor.rgb = mix(diffuseColor.rgb, safetyYellow, wornPaint * 0.72);
           }

           // 4. Boat ramp horizontal traction ribs + submerged tidal green algae & salt efflorescence
           if (vSlipWorldPos.z < -9.85 && isTopFace > 0.4) {
             float rib = 0.5 + 0.5 * sin(vSlipWorldPos.z * 28.0);
             diffuseColor.rgb *= mix(0.88, 1.02, rib);
           }
           float tideWet = smoothstep(-0.18, -1.05, vSlipWorldPos.y);
           float algaeBand = smoothstep(-0.32, -0.98, vSlipWorldPos.y) * smoothstep(-1.65, -1.05, vSlipWorldPos.y);
           float saltLine = exp(-pow((vSlipWorldPos.y + 0.28) * 7.0, 2.0)) * (1.0 - isTopFace * 0.7) * macro2;
           diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.46, tideWet);
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.09, 0.17, 0.08), algaeBand * 0.68 * (0.55 + 0.45 * macro2));
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.87, 0.85), saltLine * 0.36);

           // 5. Real-time evaporating runoff puddles from power washing
           vec2 pUv = (vSlipWorldPos.xz + 10.0) / 20.0;
           float slipWet = 0.0;
           if (pUv.x >= 0.0 && pUv.x <= 1.0 && pUv.y >= 0.0 && pUv.y <= 1.0 && isTopFace > 0.5) {
             slipWet = texture2D(uPuddleMap, pUv).r;
           }
           float totalWet = clamp(max(slipWet, tideWet * 0.85), 0.0, 1.0);
           diffuseColor.rgb *= mix(1.0, 0.46, smoothstep(0.03, 0.72, slipWet));`
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
           roughnessFactor = mix(roughnessFactor, 0.045, smoothstep(0.10, 0.75, totalWet));`
        )
        .replace(
          '#include <lights_physical_fragment>',
          `#include <lights_physical_fragment>
           #ifdef USE_CLEARCOAT
             float puddleMirror = smoothstep(0.18, 0.72, totalWet);
             material.clearcoat = puddleMirror;
             material.clearcoatRoughness = mix(0.25, 0.025, puddleMirror);
           #endif`
        );
    };

    // Deep solid concrete quay slab (extends well below waves so there is never an underside gap)
    const padGeo = new THREE.BoxGeometry(20, 2.8, 20);
    const pad = new THREE.Mesh(padGeo, concreteMat);
    pad.position.set(0, -1.4, 0);
    pad.receiveShadow = true;
    pad.name = 'slipway_concrete';
    this.scene.add(pad);
    this.groundMesh = pad;

    // Concrete boat launch ramp sloping CORRECTLY DOWNWARD into the harbor water!
    // At local z = +4.75 (meets pad at z = -10.0), world Y = 0.0.
    // At local z = -4.75 (in water at z = -19.35), world Y = -1.52 (below ocean -1.18).
    const rampAngle = -0.16;
    const rampGeo = new THREE.BoxGeometry(9.8, 0.65, 9.5);
    const ramp = new THREE.Mesh(rampGeo, concreteMat);
    ramp.rotation.x = rampAngle;
    ramp.position.set(0, -1.078, -14.64);
    ramp.receiveShadow = true;
    this.scene.add(ramp);

    // Recessed galvanized slotted iron trench drain running down the wash-bay centerline
    const drainTex = createSlottedDrainTextures();
    const grateMat = new THREE.MeshStandardMaterial({
      map: drainTex.map,
      bumpMap: drainTex.bumpMap,
      bumpScale: 0.03,
      roughnessMap: drainTex.roughnessMap,
      roughness: 0.68,
      metalness: 0.72
    });
    const grate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.018, 12.6), grateMat);
    grate.position.set(0, 0.004, 0.2);
    grate.receiveShadow = true;
    this.scene.add(grate);

    // Subtle steel angle-iron edge curbing flanking the recessed drain trench
    const curbMat = new THREE.MeshStandardMaterial({ color: 0x626b73, roughness: 0.58, metalness: 0.62 });
    for (const sx of [-0.245, 0.245]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.022, 12.66), curbMat);
      rail.position.set(sx, 0.006, 0.2);
      rail.receiveShadow = true;
      this.scene.add(rail);
    }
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

  _buildPierTimberAndFingerDock() {
    const dummy = new THREE.Object3D();
    const galvSteelMat = new THREE.MeshStandardMaterial({ color: 0x707b84, roughness: 0.45, metalness: 0.82 });
    const darkRubberMat = new THREE.MeshStandardMaterial({ color: 0x1d2126, roughness: 0.86, metalness: 0.06 });

    // 1. Weathered Timber Bull-Rails (elevated slightly on galvanized scupper blocks for drainage!)
    const beamCoords = [
      [0, 0.19, 9.84, 19.8, 0.22, 0.28],
      [9.84, 0.19, 0, 0.28, 0.22, 19.8],
      [-9.84, 0.19, 0, 0.28, 0.22, 19.8],
      [-7.55, 0.19, -9.84, 4.9, 0.22, 0.28],
      [7.55, 0.19, -9.84, 4.9, 0.22, 0.28]
    ];
    for (const [x, y, z, w, h, d] of beamCoords) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this.beamWoodMat);
      b.position.set(x, y, z);
      b.castShadow = true;
      b.receiveShadow = true;
      this.scene.add(b);
    }

    // Instanced drainage scupper blocks underneath the timber bull-rails (1 draw call)
    const scupperCoords = [];
    for (let v = -8.5; v <= 8.5; v += 3.4) {
      scupperCoords.push([v, 0.04, 9.84, 0.34, 0.08, 0.26]);
      scupperCoords.push([9.84, 0.04, v, 0.26, 0.08, 0.34]);
      scupperCoords.push([-9.84, 0.04, v, 0.26, 0.08, 0.34]);
    }
    const scupperInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), galvSteelMat, scupperCoords.length);
    scupperCoords.forEach(([x, y, z, sx, sy, sz], i) => {
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      scupperInst.setMatrixAt(i, dummy.matrix);
    });
    scupperInst.instanceMatrix.needsUpdate = true;
    scupperInst.receiveShadow = true;
    this.scene.add(scupperInst);

    // 2. Heavy Black Marine Rubber Seawall Rub-Rail Fenders along outer concrete lip
    const fenderCoords = [
      [0, -0.35, 10.06, 19.6, 0.24, 0.16],
      [10.06, -0.35, 0, 0.16, 0.24, 19.6],
      [-10.06, -0.35, 0, 0.16, 0.24, 19.6]
    ];
    for (const [x, y, z, w, h, d] of fenderCoords) {
      const f = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), darkRubberMat);
      f.position.set(x, y, z);
      this.scene.add(f);
    }

    // 3. Weathered Wooden Finger Pier / Boatyard Boardwalk flanking the left side of the launch ramp
    const fingerGroup = new THREE.Group();
    const fingerDeck = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.14, 9.2), this.deckWoodMat);
    fingerDeck.position.set(-6.4, -0.05, -14.6);
    fingerDeck.castShadow = true;
    fingerDeck.receiveShadow = true;
    fingerGroup.add(fingerDeck);

    // Timber stringers under the finger pier
    for (const sx of [-7.35, -5.45]) {
      const stringer = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 9.1), this.beamWoodMat);
      stringer.position.set(sx, -0.24, -14.6);
      stringer.castShadow = true;
      fingerGroup.add(stringer);
    }
    // Side rubber bumper rail on the launch-ramp facing edge of the finger pier
    const fingerBumper = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 9.0), darkRubberMat);
    fingerBumper.position.set(-5.16, -0.10, -14.6);
    fingerGroup.add(fingerBumper);
    this.scene.add(fingerGroup);
    this.cullableProps.push(fingerGroup);

    // 4. Instanced Photorealistic Marine Timber Pilings + Galvanized Conical Caps + Multi-Turn Hemp Wraps
    const pilingPositions = [
      [-10.42, -10.35], [10.42, -10.35], [-10.42, 10.35], [10.42, 10.35],
      [-10.42, -3.5], [-10.42, 3.5], [10.42, -3.5], [10.42, 3.5],
      [-5.18, -10.45], [5.28, -10.45],
      [-5.18, -14.6], [-5.18, -18.8], [-7.65, -14.6], [-7.65, -18.8],
      [5.28, -16.8]
    ];

    const pilingGeo = new THREE.CylinderGeometry(0.22, 0.26, 4.1, 14);
    const capGeo = new THREE.ConeGeometry(0.235, 0.11, 14);
    const pilingInst = new THREE.InstancedMesh(pilingGeo, this.pilingMat, pilingPositions.length);
    const capInst = new THREE.InstancedMesh(capGeo, galvSteelMat, pilingPositions.length);

    const ropeCenters = [];
    pilingPositions.forEach(([px, pz], idx) => {
      // Deterministic organic height & slight weathered lean so pilings never look cloned
      const seed = Math.sin(idx * 12.9898 + 4.1414) * 43758.5453;
      const frac = seed - Math.floor(seed);
      const yOffset = (frac - 0.5) * 0.34;
      const leanX = ((idx % 3) - 1) * 0.016;
      const leanZ = (((idx + 1) % 3) - 1) * 0.014;
      const rotY = frac * Math.PI * 2;
      const baseY = 0.05 + yOffset;

      dummy.position.set(px, baseY, pz);
      dummy.rotation.set(leanX, rotY, leanZ);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      pilingInst.setMatrixAt(idx, dummy.matrix);

      // Galvanized weather cap right on top of each piling
      dummy.position.set(px + leanZ * 2.0, baseY + 2.09, pz - leanX * 2.0);
      dummy.rotation.set(leanX, rotY, leanZ);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      capInst.setMatrixAt(idx, dummy.matrix);

      if (Math.abs(px) > 10 || (px < -5 && pz < -13)) {
        ropeCenters.push([px, baseY + 1.18, pz, leanX, leanZ]);
      }
    });

    pilingInst.instanceMatrix.needsUpdate = true;
    pilingInst.castShadow = true;
    pilingInst.receiveShadow = true;
    pilingInst.computeBoundingSphere();
    this.scene.add(pilingInst);

    capInst.instanceMatrix.needsUpdate = true;
    capInst.castShadow = true;
    capInst.computeBoundingSphere();
    this.scene.add(capInst);

    // Multi-turn twisted hemp rope coils (3 stacked rings per wrapped piling, 1 single InstancedMesh draw call!)
    const ropeTex = createRopeTexture();
    const ropeMat = new THREE.MeshStandardMaterial({
      map: ropeTex,
      bumpMap: ropeTex,
      bumpScale: 0.025,
      color: 0xc2aa82,
      roughness: 0.96,
      metalness: 0.0
    });
    const ropeGeo = new THREE.TorusGeometry(0.242, 0.028, 8, 20);
    const ropeInst = new THREE.InstancedMesh(ropeGeo, ropeMat, ropeCenters.length * 3);
    let ri = 0;
    for (const [px, ry, pz, lx, lz] of ropeCenters) {
      for (let t = 0; t < 3; t++) {
        dummy.position.set(px, ry + t * 0.052, pz);
        dummy.rotation.set(Math.PI / 2 + lx + (t - 1) * 0.03, t * 0.8, lz);
        dummy.scale.set(1.0 + t * 0.015, 1.0 + t * 0.015, 1.0);
        dummy.updateMatrix();
        ropeInst.setMatrixAt(ri++, dummy.matrix);
      }
    }
    ropeInst.instanceMatrix.needsUpdate = true;
    ropeInst.computeBoundingSphere();
    this.scene.add(ropeInst);

    // 5. Instanced Weathered Boatyard Safety Cones framing wash-bay corners (1 draw call)
    const coneMat = new THREE.MeshStandardMaterial({ color: 0xe85d1a, roughness: 0.62, metalness: 0.04 });
    const coneBaseMat = new THREE.MeshStandardMaterial({ color: 0x1e2228, roughness: 0.85 });
    const conePositions = [[-5.2, 6.2], [5.4, -6.3], [-5.4, -6.4]];
    const coneBodyInst = new THREE.InstancedMesh(new THREE.ConeGeometry(0.14, 0.56, 12), coneMat, conePositions.length);
    const coneBaseInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.34, 0.04, 0.34), coneBaseMat, conePositions.length);
    conePositions.forEach(([cx, cz], i) => {
      dummy.position.set(cx, 0.30, cz);
      dummy.rotation.set(0, i * 0.7, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      coneBodyInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(cx, 0.02, cz);
      dummy.updateMatrix();
      coneBaseInst.setMatrixAt(i, dummy.matrix);
    });
    coneBodyInst.instanceMatrix.needsUpdate = true;
    coneBodyInst.castShadow = true;
    coneBaseInst.instanceMatrix.needsUpdate = true;
    this.scene.add(coneBodyInst, coneBaseInst);
  }

  _buildDockProps() {
    const gltfLoader = createDracoGLTFLoader();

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
          this.cullableProps.push(bol);
        }
        this._requestShadowRefresh();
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
        rig.position.set(5.6, -sBox.min.y, 4.6);
        rig.rotation.y = -0.85;
        rig.traverse((c) => {
          if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; }
        });
        this.scene.add(rig);
        this.cullableProps.push(rig);
        this.pumpOutletWorld.set(5.15, 0.34, 4.25);
        this._requestShadowRefresh();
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
        bucket.position.set(4.75, -sBox.min.y, 5.35);
        bucket.traverse((c) => {
          if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; }
        });
        this.scene.add(bucket);
        this.cullableProps.push(bucket);
        this._requestShadowRefresh();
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
        this.cullableProps.push(buoy);
        this._requestShadowRefresh();
      },
      undefined,
      () => {}
    );

    // 5. Poly Haven CC0 Weathered Wooden Cargo Crates (back-left boatyard corner)
    gltfLoader.load(
      './assets/models/wooden_crate_01/wooden_crate_01_1k.gltf',
      (gltf) => {
        const template = gltf.scene;
        const box = new THREE.Box3().setFromObject(template);
        const size = new THREE.Vector3();
        box.getSize(size);
        const s = 0.92 / Math.max(size.y, 0.001);
        template.scale.setScalar(s);
        const sBox = new THREE.Box3().setFromObject(template);
        const h = sBox.max.y - sBox.min.y;

        const placements = [
          { pos: [-7.9, -sBox.min.y, -7.2], rot: 0.24, scale: 1.0 },
          { pos: [-7.1, -sBox.min.y, -8.15], rot: -0.38, scale: 0.88 },
          { pos: [-7.85, -sBox.min.y + h * 0.98, -7.22], rot: 0.58, scale: 0.78 }
        ];
        for (const pl of placements) {
          const crate = template.clone(true);
          crate.scale.multiplyScalar(pl.scale);
          const cb = new THREE.Box3().setFromObject(crate);
          crate.position.set(pl.pos[0], pl.pos[1] === -sBox.min.y ? -cb.min.y : pl.pos[1], pl.pos[2]);
          crate.rotation.y = pl.rot;
          crate.traverse((c) => {
            if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; }
          });
          this.scene.add(crate);
          this.cullableProps.push(crate);
        }
        this._requestShadowRefresh();
      },
      undefined,
      () => {}
    );

    // 6. Poly Haven CC0 Weathered Industrial Marine Drums / Barrels (back-right boatyard corner)
    gltfLoader.load(
      './assets/models/Barrel_01/Barrel_01_1k.gltf',
      (gltf) => {
        const template = gltf.scene;
        const box = new THREE.Box3().setFromObject(template);
        const size = new THREE.Vector3();
        box.getSize(size);
        const s = 0.96 / Math.max(size.y, 0.001);
        template.scale.setScalar(s);
        const sBox = new THREE.Box3().setFromObject(template);

        const placements = [
          { pos: [7.85, -sBox.min.y, -6.9], rot: 0.4 },
          { pos: [8.55, -sBox.min.y, -6.15], rot: 2.1 }
        ];
        for (const pl of placements) {
          const barrel = template.clone(true);
          barrel.position.set(pl.pos[0], pl.pos[1], pl.pos[2]);
          barrel.rotation.y = pl.rot;
          barrel.traverse((c) => {
            if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; }
          });
          this.scene.add(barrel);
          this.cullableProps.push(barrel);
        }
        this._requestShadowRefresh();
      },
      undefined,
      () => {}
    );
  }

  _buildFloodlightTowers() {
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.78 });
    const housingMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.6 });

    for (const [fx, fz] of [[-8.9, -4.5], [8.9, 5.2]]) {
      const tower = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.16, 10), poleMat);
      base.position.set(fx, 0.08, fz);
      tower.add(base);

      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.085, 5.4, 10), poleMat);
      pole.position.set(fx, 2.7, fz);
      pole.castShadow = true;
      tower.add(pole);

      const head = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.28, 0.22), housingMat);
      head.position.set(fx, 5.42, fz);
      head.lookAt(0, 1.5, 0);
      tower.add(head);

      const bulbMat = new THREE.MeshStandardMaterial({
        color: 0xfff3d1,
        emissive: 0xffd58a,
        emissiveIntensity: 0.05
      });
      const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.20), bulbMat);
      lens.position.set(0, 0, 0.115);
      head.add(lens);
      this.floodBulbMats.push(bulbMat);

      this.scene.add(tower);
      this.cullableProps.push(tower);

      const spot = new THREE.SpotLight(0xffe9c4, 0, 26, Math.PI / 3.2, 0.55, 1.35);
      spot.position.set(fx, 5.3, fz);
      spot.target.position.set(0, 1.2, 0);
      spot.visible = false; // Enabled only in Sunset / Mist / Night presets
      this.scene.add(spot);
      this.scene.add(spot.target);
      this.floodLights.push(spot);
    }
  }

  _buildSeagulls() {
    const wingMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.6 });
    const wingGeo = new THREE.BoxGeometry(0.48, 0.02, 0.14);
    const bodyGeo = new THREE.ConeGeometry(0.06, 0.34, 6).rotateX(Math.PI / 2);

    for (let i = 0; i < 5; i++) {
      const bird = new THREE.Group();
      const body = new THREE.Mesh(bodyGeo, bodyMat);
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

  setWasherColor() {}

  /**
   * Frustum-culls dock props & distant gulls so we only animate/render what the player sees!
   * Returns count of culled objects for the live Performance Profiler HUD.
   */
  cullWithFrustum(frustum, forceVisible = false) {
    let culled = 0;
    for (let i = 0; i < this.cullableProps.length; i++) {
      const obj = this.cullableProps[i];
      if (!obj.userData._cullSphere) {
        const b = new THREE.Box3().setFromObject(obj);
        obj.userData._cullSphere = b.getBoundingSphere(new THREE.Sphere());
      }
      const vis = forceVisible ? true : frustum.intersectsSphere(obj.userData._cullSphere);
      obj.visible = vis;
      if (!vis) culled++;
    }

    for (let i = 0; i < this.gulls.length; i++) {
      const g = this.gulls[i];
      _gullSphere.center.copy(g.group.position);
      _gullSphere.radius = 1.2;
      const vis = forceVisible ? true : frustum.intersectsSphere(_gullSphere);
      g.group.visible = vis;
      if (!vis) culled++;
    }
    return culled;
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

      // Only compute wing rotation animation if visible in camera frustum
      if (g.group.visible) {
        g.group.rotation.y = -ang;
        g.group.rotation.z = 0.18;
        const glideCycle = Math.sin(elapsedTime * 0.55 + g.phase);
        const flap = glideCycle > 0.15 ? Math.sin(elapsedTime * g.flapSpeed + g.phase) * 0.45 : 0.08;
        g.leftWing.rotation.z = flap;
        g.rightWing.rotation.z = -flap;
      }
    }
  }
}

const _gullSphere = new THREE.Sphere();
