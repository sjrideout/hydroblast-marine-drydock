import * as THREE from 'three';

/**
 * GPU Ping-Pong Fluid-Film & Multi-Layer Dirt Erosion Simulation
 *
 * Mask channels (RGBA):
 *   R = Soft grime / harbor silt / mud (0..1)
 *   G = Hard marine algae / calcified barnacle crust / rust scale (0..1)
 *   B = Surface water film / wetness (0..1, drips downward with gravity & evaporates)
 *   A = Clinging marine soap bio-foam (0..1, drips slowly, lowers hard-crust threshold by 3x)
 *
 * Uses UV-space world-projected mesh rendering (Splatoon / PowerWash Simulator technique)
 * so flat fan jets carve razor-sharp, distortion-free cuts seamlessly across curved hulls,
 * UV seams, and imported CC0 GLTF meshes alike.
 */

const COPY_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

// Advects wetness & soap downward slightly for realistic dripping trails and handles evaporation
const DRIP_EVAP_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uPrevMask;
uniform vec2 uTexelSize;
uniform float uDt;
uniform float uDripDirY; // +1 or -1 in UV space corresponding to upward world direction
uniform sampler2D uGutter;
varying vec2 vUv;

void main() {
  // Texels just outside a part copy the nearest one on it, so dirt reaches right up to every edge and seam.
  vec2 uv = vUv + (floor(texture2D(uGutter, vUv).rg * 255.0 + 0.5) - 128.0) * uTexelSize;
  vec4 cur = texture2D(uPrevMask, uv);

  // Sample slightly "above" in UV space to pull water film & soap downward by gravity
  vec2 aboveUv = clamp(uv + vec2(0.0, uDripDirY * uTexelSize.y * 1.45), 0.001, 0.999);
  vec2 aboveL  = clamp(uv + vec2(-uTexelSize.x * 0.7, uDripDirY * uTexelSize.y * 1.25), 0.001, 0.999);
  vec2 aboveR  = clamp(uv + vec2( uTexelSize.x * 0.7, uDripDirY * uTexelSize.y * 1.25), 0.001, 0.999);

  vec4 upC = texture2D(uPrevMask, aboveUv);
  vec4 upL = texture2D(uPrevMask, aboveL);
  vec4 upR = texture2D(uPrevMask, aboveR);

  // Water only runs downward when thicker than capillary surface-tension retention (> 0.44)
  float inflowWet = max(upC.b, 0.5 * (upL.b + upR.b));
  float excessWet = max(0.0, inflowWet - 0.44);
  float dripRate = smoothstep(0.44, 0.96, inflowWet) * uDt * 1.45;
  float newWet = max(cur.b, mix(cur.b, inflowWet * 0.94, clamp(dripRate, 0.0, 0.42)));

  // Drain thick pooled film faster while remaining thin dampness evaporates steadily in coastal sun
  float drainLoss = max(0.0, newWet - 0.44) * uDt * 0.14;
  newWet = max(0.0, newWet - drainLoss - uDt * 0.032);

  // Soap creeps downward more slowly than pure water and gently dissipates
  float inflowSoap = upC.a;
  float soapDrip = smoothstep(0.42, 0.95, inflowSoap) * uDt * 0.35;
  float newSoap = max(cur.a, mix(cur.a, inflowSoap * 0.96, clamp(soapDrip, 0.0, 0.24)));
  newSoap = max(0.0, newSoap - uDt * 0.016);

  gl_FragColor = vec4(cur.r, cur.g, clamp(newWet, 0.0, 1.0), clamp(newSoap, 0.0, 1.0));
}
`;

// Initial procedural dirt seeding directly in world-space via UV rasterization
const INIT_DIRT_VERT = /* glsl */ `
uniform mat4 uModelMatrix;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

void main() {
  vUv = uv;
  vec4 wp = uModelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(uModelMatrix) * normal);
  gl_Position = vec4(uv.x * 2.0 - 1.0, uv.y * 2.0 - 1.0, 0.0, 1.0);
}
`;

const INIT_DIRT_FRAG = /* glsl */ `
precision highp float;
uniform float uWaterlineY;
uniform float uSiltBase;
uniform float uCrustBase;
uniform float uDirtStyle;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float noise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
        mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
        mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise3(p);
    p *= 2.04;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 wp = vWorldPos;
  vec3 wn = normalize(vWorldNormal);

  float n1 = fbm(wp * 1.65);
  float n2 = fbm(wp * 4.8 + vec3(7.1, 2.3, 4.9));
  float streaks = fbm(vec3(wp.x * 5.0, wp.y * 0.85, wp.z * 5.0));

  // Realistic marine waterline band: below waterline = heavy algae/barnacles; above = streaks + silt
  float belowWaterline = smoothstep(uWaterlineY + 0.24, uWaterlineY - 0.14, wp.y);
  float waterlineRing = exp(-pow((wp.y - uWaterlineY) * 5.2, 2.0));
  float upward = clamp(wn.y * 0.5 + 0.5, 0.0, 1.0);

  // Soft harbor silt / road grime / salt haze coats broadly, slightly heavier on upward faces & streaks
  float silt = uSiltBase * (0.58 + 0.36 * n1 + 0.24 * streaks + 0.16 * upward);
  silt = clamp(silt, 0.22, 1.0);

  // Tough grime / crust placement tailored realistically by job type!
  float crustZone = 0.0;
  if (uDirtStyle > 5.5) {
    // Pavement & Swimming Pools: thick dark moss, black lichen & algae pooling on horizontal & lower surfaces
    crustZone = clamp(0.45 + 0.55 * upward * (0.5 + 0.5 * n1) + belowWaterline * 0.45, 0.0, 1.0);
  } else if (uDirtStyle > 4.5) {
    // Houses & Statues: rain streaks, hillside green moss & stone lichen (ZERO barnacles!)
    crustZone = clamp(0.35 * upward + 0.55 * streaks + 0.35 * n2, 0.0, 1.0);
  } else if (uDirtStyle > 3.5) {
    // Boat trailer & Cars: road mud / wheel-arch clay / soot splashes (ZERO barnacles!)
    float lowSplash = smoothstep(uWaterlineY + 0.35, uWaterlineY - 0.35, wp.y);
    crustZone = uCrustBase > 0.01 ? clamp(lowSplash * 0.85 + 0.25 * n2, 0.0, 1.0) : 0.0;
  } else if (uDirtStyle > 0.5 && uDirtStyle < 2.5) {
    // Ocean buoy & deeply submerged marine artifacts
    crustZone = mix(0.55, 1.0, clamp(belowWaterline + 0.45 * n1, 0.0, 1.0));
  } else {
    // Boats: heavy algae & calcified barnacles strictly below & along the waterline band
    crustZone = clamp(belowWaterline * 0.98 + waterlineRing * 0.85, 0.0, 1.0);
  }
  float crust = uCrustBase * crustZone * (0.68 + 0.45 * n2);
  crust = clamp(crust, 0.0, 1.0);

  gl_FragColor = vec4(silt, crust, 0.0, 0.0);
}
`;

// World-space UV-projected physics brush pass
const WASH_BRUSH_VERT = /* glsl */ `
uniform mat4 uModelMatrix;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

void main() {
  vUv = uv;
  vec4 wp = uModelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(uModelMatrix) * normal);
  gl_Position = vec4(uv.x * 2.0 - 1.0, uv.y * 2.0 - 1.0, 0.0, 1.0);
}
`;

const WASH_BRUSH_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uPrevMask;
uniform vec3 uNozzlePos;
uniform vec3 uSprayDir;
uniform vec3 uFanRight;
uniform vec3 uFanUp;
uniform vec3 uHitPoint;
uniform float uFanHalfAngle;
uniform float uFanThickness;
uniform float uPower;         // Combined PSI * nozzleFocus * rangeScale
uniform float uSoftCut;
uniform float uHardCut;
uniform float uHardness;      // Job crust hardness
uniform float uFlow;          // Bigger pumps move more water, which rinses a wider band
uniform float uGrime;         // How firmly the job's soft grime is baked on
uniform float uIsSoap;        // 1.0 when spraying bio-foam
uniform float uIsTurbo;       // 1.0 when spinning rotary jet
uniform float uTurboAngle;
uniform float uDt;
uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float noise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
        mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
        mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

void main() {
  vec3 toFrag = vWorldPos - uNozzlePos;
  float dist = length(toFrag);
  if (dist < 0.05) discard;

  // Guard against spraying through the back side of a thin hull
  float distToHit = length(vWorldPos - uHitPoint);
  float maxInfluenceRadius = max(0.42, dist * uFanHalfAngle * 1.9 * uFlow + 0.30);
  if (distToHit > maxInfluenceRadius) discard;

  // Surface facing check (must face toward incoming water stream)
  vec3 rayToFrag = toFrag / dist;
  vec3 wn = normalize(vWorldNormal);
  float facing = dot(wn, -rayToFrag);
  if (facing <= 0.04) discard;

  // Depth slab check around hit plane along spray direction
  float alongSpray = dot(vWorldPos - uHitPoint, uSprayDir);
  if (abs(alongSpray) > 0.80) discard;

  // Project onto nozzle fan axes
  float forward = dot(toFrag, uSprayDir);
  if (forward <= 0.05) discard;

  float uCoord = dot(toFrag, uFanRight) / forward;
  float vCoord = dot(toFrag, uFanUp) / forward;

  float coreWeight = 0.0;
  float splashHalo = 0.0;

  if (uIsTurbo > 0.5) {
    float orbitR = uFanHalfAngle * 0.62;
    vec2 beamCenter = vec2(cos(uTurboAngle), sin(uTurboAngle)) * orbitR;
    vec2 prevCenter = vec2(cos(uTurboAngle - 0.55), sin(uTurboAngle - 0.55)) * orbitR;
    vec2 pa = vec2(uCoord, vCoord) - prevCenter;
    vec2 ba = beamCenter - prevCenter;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
    float dArc = length(pa - ba * h);
    coreWeight = 1.0 - smoothstep(0.024, 0.064, dArc);
    splashHalo = 1.0 - smoothstep(0.04, uFanHalfAngle * 1.6 * uFlow, length(vec2(uCoord, vCoord)));
  } else {
    float normU = abs(uCoord) / max(uFanHalfAngle, 0.010);
    float normV = abs(vCoord) / max(uFanThickness, 0.010);
    float edgeNoise = (noise3(vWorldPos * 28.0 + vec3(uTime * 3.0)) - 0.5) * 0.14;
    float bladeDist = max(normU, normV) + edgeNoise;
    float cornerDist = length(vec2(max(normU - 0.72, 0.0) / 0.28, normV));
    float d = mix(bladeDist, cornerDist, 0.35);
    coreWeight = 1.0 - smoothstep(0.68, 1.06, d);

    float haloDist = length(vec2(uCoord / max(uFanHalfAngle * 1.7, 0.07), vCoord / max(uFanThickness * 3.6, 0.08))) / uFlow;
    splashHalo = (1.0 - smoothstep(0.35, 1.25, haloDist));
  }

  if (coreWeight <= 0.001 && splashHalo <= 0.001) discard;

  vec4 cur = texture2D(uPrevMask, vUv);
  float silt = cur.r;
  float crust = cur.g;
  float wet = cur.b;
  float soap = cur.a;

  // Authentic inverse-square standoff pressure attenuation: get close to blast tough barnacles!
  float standoffAtten = 1.0 / (1.0 + 0.15 * dist * dist);
  float angleFactor = pow(clamp(facing, 0.0, 1.0), 0.70);
  float pressure = uPower * standoffAtten * angleFactor;
  float impactStress = pressure * coreWeight;
  // Water that splashes off the blade rinses a wider band, more gently. Crust only gives way to it when the rig is strong enough.
  float washStress = pressure * max(coreWeight, splashHalo * 0.3);

  float microFracture = 0.72 + 0.56 * noise3(vWorldPos * 38.0);

  if (uIsSoap > 0.5) {
    float addSoap = (coreWeight * 0.85 + splashHalo * 0.7) * uDt * 9.0 * standoffAtten;
    soap = clamp(soap + addSoap, 0.0, 1.0);
    wet = clamp(wet + (coreWeight * 0.5 + splashHalo * 0.35) * uDt * 2.5, 0.0, 1.0);
    silt = max(0.0, silt - impactStress * uSoftCut * uDt * 0.45);
  } else {
    // Soap pre-soak dramatically softens tough barnacles & baked moss!
    float soapSoftener = 1.0 + soap * 2.4;

    // Soft harbor silt / dust shears off crisply
    float softRemove = washStress * uSoftCut * microFracture * uDt * 7.0 / uGrime;
    silt = max(0.0, silt - softRemove);

    // Tough barnacles & crust require real proximity, narrower nozzle, higher PSI, or Bio-Foam pre-soak!
    float crustThreshold = 0.25 * uHardness / soapSoftener;
    float effectiveHardStress = max(0.0, washStress * uHardCut * soapSoftener - crustThreshold * 0.36);
    float hardRemove = effectiveHardStress * microFracture * uDt * 5.0 / max(uHardness * 0.75, 0.3);
    crust = max(0.0, crust - hardRemove);

    if (silt < 0.06 && max(coreWeight, splashHalo) > 0.45) silt = 0.0;
    if (crust < 0.06 && max(coreWeight, splashHalo) > 0.45 && effectiveHardStress > 0.05) crust = 0.0;

    soap = max(0.0, soap - (coreWeight * 2.8 + splashHalo * 0.65) * uDt * 0.6);
    float addWet = (coreWeight * 3.2 + splashHalo * 1.1) * uDt * 2.4 * standoffAtten;
    wet = clamp(wet + addWet, 0.0, 1.0);
  }

  gl_FragColor = vec4(silt, crust, wet, soap);
}
`;

// Marks the texels a part covers
const COVER_VERT = /* glsl */ `
void main() {
  gl_Position = vec4(uv.x * 2.0 - 1.0, uv.y * 2.0 - 1.0, 0.0, 1.0);
}
`;
const COVER_FRAG = /* glsl */ `
void main() {
  gl_FragColor = vec4(1.0);
}
`;

// For texels up to two steps outside a part: how far away the nearest covered texel is, stored as step + 128
const GUTTER_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uCover;
uniform vec2 uTexelSize;
varying vec2 vUv;
void main() {
  vec2 best = vec2(0.0);
  if (texture2D(uCover, vUv).r < 0.5) {
    float bestDist = 99.0;
    for (int y = -2; y <= 2; y++) {
      for (int x = -2; x <= 2; x++) {
        vec2 o = vec2(float(x), float(y));
        float d = dot(o, o);
        if (d < bestDist && texture2D(uCover, vUv + o * uTexelSize).r > 0.5) {
          bestDist = d;
          best = o;
        }
      }
    }
  }
  gl_FragColor = vec4((best + 128.0) / 255.0, 0.0, 1.0);
}
`;

// Snap-clean pass when a component hits 94% clean so no last speck remains
const CLEAR_DIRT_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uPrevMask;
varying vec2 vUv;
void main() {
  vec4 cur = texture2D(uPrevMask, vUv);
  gl_FragColor = vec4(0.0, 0.0, max(cur.b, 0.65), 0.0);
}
`;

// Thins the starting dirt by a coarse map: 0 leaves a spot clean, 1 leaves it as dirty as it was
const THIN_DIRT_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uPrevMask;
uniform sampler2D uKeep;
varying vec2 vUv;
void main() {
  vec4 cur = texture2D(uPrevMask, vUv);
  float keep = texture2D(uKeep, vUv).r;
  gl_FragColor = vec4(cur.rg * keep, cur.ba);
}
`;

// The same for models that carry their own answer at every corner (see tools/boat/build.py)
const THIN_BY_REACH_VERT = /* glsl */ `
uniform mat4 uModelMatrix;
attribute vec4 color;
varying vec3 vWorldPos;
varying vec2 vUv;
varying float vReach;
void main() {
  vUv = uv;
  vReach = color.r;
  vWorldPos = (uModelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = vec4(uv.x * 2.0 - 1.0, uv.y * 2.0 - 1.0, 0.0, 1.0);
}
`;
const THIN_BY_REACH_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uPrevMask;
varying vec3 vWorldPos;
varying vec2 vUv;
varying float vReach;
void main() {
  vec4 cur = texture2D(uPrevMask, vUv);
  // About one nook in three keeps its dirt, like isDirtyPocket below
  float pocket = fract(sin(dot(floor(vWorldPos / 0.8), vec3(127.1, 311.7, 74.7))) * 43758.5453);
  float keep = vReach > 0.05 && pocket < 0.35 ? 1.0 : smoothstep(0.1, 0.35, vReach);
  gl_FragColor = vec4(cur.rg * keep, cur.ba);
}
`;

// Downsample pass for accurate GPU-to-CPU cleanliness readout
const DOWNSAMPLE_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uMask;
varying vec2 vUv;
void main() {
  vec4 m = texture2D(uMask, vUv);
  // Output combined dirt in R, silt in G, crust in B
  float dirt = clamp(m.r * 0.45 + m.g * 0.55, 0.0, 1.0);
  gl_FragColor = vec4(dirt, m.r, m.g, 1.0);
}
`;

export class WashableSurface {
  constructor(renderer, mesh, options = {}) {
    this.renderer = renderer;
    this.mesh = mesh;
    this.id = options.id || mesh.name || `part_${Math.random().toString(36).slice(2, 7)}`;
    this.label = options.label || 'Hull Section';
    this.materialType = options.materialType || 'fiberglass'; // fiberglass, metal, wood, rubber
    this.resolution = options.resolution || 512;
    this.waterlineY = options.waterlineY ?? 1.35;
    this.siltBase = options.siltBase ?? 0.92;
    this.crustBase = options.crustBase ?? 0.85;
    this.dirtStyle = options.dirtStyle ?? 0;
    this.dripDirY = options.dripDirY ?? 1.0;
    this.rewardShare = options.rewardShare ?? 1.0;
    this.doneAt = options.doneAt ?? 0.94;

    const rtOpts = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: false
    };

    this.rtA = new THREE.WebGLRenderTarget(this.resolution, this.resolution, rtOpts);
    this.rtB = new THREE.WebGLRenderTarget(this.resolution, this.resolution, rtOpts);
    this.readRT = this.rtA;
    this.writeRT = this.rtB;
    this.gutterRT = new THREE.WebGLRenderTarget(this.resolution, this.resolution, {
      ...rtOpts,
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      format: THREE.RGFormat
    });

    this.cleanProgress = 0; // 0..1
    this.initialDirtSum = 1;
    this.isCompleted = false;
    this.completionFlash = 0;
    this.hasActiveWater = false;
    this.dirtySinceMeasure = false;

    // Cloned UV-rasterization proxy mesh sharing geometry without allocating extra buffers
    this.uvMesh = new THREE.Mesh(mesh.geometry, null);
    this.uvMesh.frustumCulled = false;
    this.uvScene = new THREE.Scene();
    this.uvScene.add(this.uvMesh);
    this.uvCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  }

  get maskTexture() {
    return this.readRT.texture;
  }

  swap() {
    const tmp = this.readRT;
    this.readRT = this.writeRT;
    this.writeRT = tmp;
  }

  dispose() {
    this.rtA.dispose();
    this.rtB.dispose();
    this.gutterRT.dispose();
  }
}

export class DirtSimulation {
  constructor(renderer) {
    this.renderer = renderer;
    this.surfaces = [];
    this.measureCursor = 0;
    this.measureTimer = 0;

    // Full-screen quad setup
    this.quadGeo = new THREE.PlaneGeometry(2, 2);
    this.quadMesh = new THREE.Mesh(this.quadGeo, null);
    this.quadScene = new THREE.Scene();
    this.quadScene.add(this.quadMesh);
    this.orthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // 32x32 downsample target for super fast zero-stall GPU cleanliness readback
    this.sampleSize = 32;
    this.sampleRT = new THREE.WebGLRenderTarget(this.sampleSize, this.sampleSize, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
      depthBuffer: false,
      stencilBuffer: false
    });
    this.pixelBuffer = new Uint8Array(this.sampleSize * this.sampleSize * 4);

    // Shared shaders
    this.dripMat = new THREE.ShaderMaterial({
      vertexShader: COPY_VERT,
      fragmentShader: DRIP_EVAP_FRAG,
      uniforms: {
        uPrevMask: { value: null },
        uGutter: { value: null },
        uTexelSize: { value: new THREE.Vector2(1 / 512, 1 / 512) },
        uDt: { value: 0.016 },
        uDripDirY: { value: 1.0 }
      },
      depthTest: false,
      depthWrite: false
    });

    this.coverMat = new THREE.ShaderMaterial({
      vertexShader: COVER_VERT,
      fragmentShader: COVER_FRAG,
      side: THREE.DoubleSide,
      depthTest: false,
      depthWrite: false
    });

    this.gutterMat = new THREE.ShaderMaterial({
      vertexShader: COPY_VERT,
      fragmentShader: GUTTER_FRAG,
      uniforms: { uCover: { value: null }, uTexelSize: { value: new THREE.Vector2() } },
      depthTest: false,
      depthWrite: false
    });

    this.initMat = new THREE.ShaderMaterial({
      vertexShader: INIT_DIRT_VERT,
      fragmentShader: INIT_DIRT_FRAG,
      uniforms: {
        uModelMatrix: { value: new THREE.Matrix4() },
        uWaterlineY: { value: 1.35 },
        uSiltBase: { value: 0.92 },
        uCrustBase: { value: 0.85 },
        uDirtStyle: { value: 0 }
      },
      side: THREE.DoubleSide,
      depthTest: false,
      depthWrite: false
    });

    this.brushMat = new THREE.ShaderMaterial({
      vertexShader: WASH_BRUSH_VERT,
      fragmentShader: WASH_BRUSH_FRAG,
      uniforms: {
        uPrevMask: { value: null },
        uModelMatrix: { value: new THREE.Matrix4() },
        uNozzlePos: { value: new THREE.Vector3() },
        uSprayDir: { value: new THREE.Vector3(0, 0, -1) },
        uFanRight: { value: new THREE.Vector3(1, 0, 0) },
        uFanUp: { value: new THREE.Vector3(0, 1, 0) },
        uHitPoint: { value: new THREE.Vector3() },
        uFanHalfAngle: { value: 0.2 },
        uFanThickness: { value: 0.04 },
        uPower: { value: 1.0 },
        uSoftCut: { value: 1.0 },
        uHardCut: { value: 0.5 },
        uHardness: { value: 1.0 },
        uFlow: { value: 1.0 },
        uGrime: { value: 1.0 },
        uIsSoap: { value: 0.0 },
        uIsTurbo: { value: 0.0 },
        uTurboAngle: { value: 0.0 },
        uDt: { value: 0.016 },
        uTime: { value: 0.0 }
      },
      side: THREE.DoubleSide,
      depthTest: false,
      depthWrite: false
    });

    this.clearDirtMat = new THREE.ShaderMaterial({
      vertexShader: COPY_VERT,
      fragmentShader: CLEAR_DIRT_FRAG,
      uniforms: { uPrevMask: { value: null } },
      depthTest: false,
      depthWrite: false
    });

    this.thinDirtMat = new THREE.ShaderMaterial({
      vertexShader: COPY_VERT,
      fragmentShader: THIN_DIRT_FRAG,
      uniforms: { uPrevMask: { value: null }, uKeep: { value: null } },
      depthTest: false,
      depthWrite: false
    });

    this.thinByReachMat = new THREE.ShaderMaterial({
      vertexShader: THIN_BY_REACH_VERT,
      fragmentShader: THIN_BY_REACH_FRAG,
      uniforms: { uPrevMask: { value: null }, uModelMatrix: { value: new THREE.Matrix4() } },
      side: THREE.DoubleSide,
      depthTest: false,
      depthWrite: false
    });

    this.downsampleMat = new THREE.ShaderMaterial({
      vertexShader: COPY_VERT,
      fragmentShader: DOWNSAMPLE_FRAG,
      uniforms: { uMask: { value: null } },
      depthTest: false,
      depthWrite: false
    });
  }

  registerSurface(mesh, options = {}) {
    mesh.updateWorldMatrix(true, false);
    const surface = new WashableSurface(this.renderer, mesh, options);
    this.initializeSurfaceDirt(surface);
    this.surfaces.push(surface);
    return surface;
  }

  initializeSurfaceDirt(surface) {
    const prevTarget = this.renderer.getRenderTarget();
    const prevAutoClear = this.renderer.autoClear;

    this.renderer.autoClear = true;
    this.renderer.setClearColor(0x000000, 0);

    surface.mesh.updateWorldMatrix(true, false);
    this.initMat.uniforms.uModelMatrix.value.copy(surface.mesh.matrixWorld);
    this.initMat.uniforms.uWaterlineY.value = surface.waterlineY;
    this.initMat.uniforms.uSiltBase.value = surface.siltBase;
    this.initMat.uniforms.uCrustBase.value = surface.crustBase;
    this.initMat.uniforms.uDirtStyle.value = surface.dirtStyle;

    // Work out which texels lie just outside the part's edges
    surface.uvMesh.material = this.coverMat;
    this.renderer.setRenderTarget(surface.writeRT);
    this.renderer.clear();
    this.renderer.render(surface.uvScene, surface.uvCamera);
    this.gutterMat.uniforms.uCover.value = surface.writeRT.texture;
    this.gutterMat.uniforms.uTexelSize.value.setScalar(1 / surface.resolution);
    this.quadMesh.material = this.gutterMat;
    this.renderer.setRenderTarget(surface.gutterRT);
    this.renderer.render(this.quadScene, this.orthoCam);

    surface.uvMesh.material = this.initMat;

    // Render initial world-space dirt onto readRT
    this.renderer.setRenderTarget(surface.readRT);
    this.renderer.clear();
    this.renderer.render(surface.uvScene, surface.uvCamera);
    this._drip(surface, 0);

    // Measure initial baseline dirt sum across populated UV islands
    surface.initialDirtSum = Math.max(0.01, this._measureRawDirtSum(surface));
    surface.cleanProgress = 0;
    surface.isCompleted = false;

    this.renderer.setRenderTarget(prevTarget);
    this.renderer.autoClear = prevAutoClear;
  }

  /**
   * Apply a water spray impact to all surfaces near the hit point (handles multi-part overlap smoothly)
   */
  applySpray(params, dt, elapsedTime) {
    const {
      nozzlePos,
      sprayDir,
      fanRight,
      fanUp,
      hitPoint,
      hitMesh,
      fanHalfAngle,
      fanThickness,
      power,
      softCut,
      hardCut,
      hardness,
      grime = 1.0,
      flow = 1.0,
      isSoap,
      isTurbo,
      turboAngle
    } = params;

    const prevTarget = this.renderer.getRenderTarget();
    const prevAutoClear = this.renderer.autoClear;

    this.brushMat.uniforms.uNozzlePos.value.copy(nozzlePos);
    this.brushMat.uniforms.uSprayDir.value.copy(sprayDir);
    this.brushMat.uniforms.uFanRight.value.copy(fanRight);
    this.brushMat.uniforms.uFanUp.value.copy(fanUp);
    this.brushMat.uniforms.uHitPoint.value.copy(hitPoint);
    this.brushMat.uniforms.uFanHalfAngle.value = fanHalfAngle;
    this.brushMat.uniforms.uFanThickness.value = fanThickness;
    this.brushMat.uniforms.uPower.value = power;
    this.brushMat.uniforms.uSoftCut.value = softCut;
    this.brushMat.uniforms.uHardCut.value = hardCut;
    this.brushMat.uniforms.uHardness.value = hardness;
    this.brushMat.uniforms.uGrime.value = grime;
    this.brushMat.uniforms.uFlow.value = flow;
    this.brushMat.uniforms.uIsSoap.value = isSoap ? 1.0 : 0.0;
    this.brushMat.uniforms.uIsTurbo.value = isTurbo ? 1.0 : 0.0;
    this.brushMat.uniforms.uTurboAngle.value = turboAngle;
    this.brushMat.uniforms.uDt.value = dt;
    this.brushMat.uniforms.uTime.value = elapsedTime;

    const hitDist = nozzlePos.distanceTo(hitPoint);
    const hitBoundingRadius = Math.max(0.55, hitDist * fanHalfAngle * 1.9 * flow + 0.35);

    for (let i = 0; i < this.surfaces.length; i++) {
      const s = this.surfaces[i];
      // Bounding-sphere quick reject so we only render surfaces actually near the spray fan
      if (!s.mesh.geometry.boundingSphere) s.mesh.geometry.computeBoundingSphere();
      const sphere = s.mesh.geometry.boundingSphere;
      const worldCenter = _tmpVec.copy(sphere.center).applyMatrix4(s.mesh.matrixWorld);
      const maxScale = s.mesh.matrixWorld.getMaxScaleOnAxis();
      if (s.mesh !== hitMesh && worldCenter.distanceTo(hitPoint) > sphere.radius * maxScale + hitBoundingRadius) {
        continue;
      }

      // 1. Copy previous mask into writeRT (with drip/evap)
      this.renderer.autoClear = false;
      this._dripInto(s, dt);

      // 2. Stamp UV-projected brush directly over writeRT reading from readRT
      s.mesh.updateWorldMatrix(true, false);
      this.brushMat.uniforms.uPrevMask.value = s.readRT.texture;
      this.brushMat.uniforms.uModelMatrix.value.copy(s.mesh.matrixWorld);
      s.uvMesh.material = this.brushMat;
      this.renderer.render(s.uvScene, s.uvCamera);

      s.swap();
      s.hasActiveWater = true;
      s.dirtySinceMeasure = true;
      s.wetRemainingSec = 36.0;

      // Update bound material uniform immediately
      if (s.onMaskSwapped) s.onMaskSwapped(s.readRT.texture);
    }

    this.renderer.setRenderTarget(prevTarget);
    this.renderer.autoClear = prevAutoClear;
  }

  /**
   * Step gravity water dripping & evaporation across wet surfaces and periodically measure cleanliness
   * ONLY for surfaces actually washed since last check (zero GPU readPixels stall when idle!)
   */
  step(dt, onSurfaceCompleted) {
    const prevTarget = this.renderer.getRenderTarget();
    const prevAutoClear = this.renderer.autoClear;
    this.renderer.autoClear = false;

    this.dripAccum = (this.dripAccum || 0) + dt;
    const runDrip = this.dripAccum >= 0.033;
    const dripDt = runDrip ? Math.min(this.dripAccum, 0.12) : 0;
    if (runDrip) this.dripAccum = 0;

    for (let i = 0; i < this.surfaces.length; i++) {
      const s = this.surfaces[i];
      if (s.completionFlash > 0) {
        s.completionFlash = Math.max(0, s.completionFlash - dt * 1.45);
      }
      if (!runDrip || !s.hasActiveWater) continue;

      if (typeof s.wetRemainingSec === 'number') {
        s.wetRemainingSec -= dripDt;
        if (s.wetRemainingSec <= 0) {
          s.hasActiveWater = false;
          continue;
        }
      }

      this._drip(s, dripDt);
    }

    // Dirty-flagged round-robin cleanliness readback (at most 1 dirty surface every 220ms; zero cost when idle!)
    this.measureTimer += dt;
    if (this.surfaces.length > 0 && this.measureTimer >= 0.22) {
      this.measureTimer = 0;
      const len = this.surfaces.length;
      for (let tries = 0; tries < len; tries++) {
        const s = this.surfaces[this.measureCursor % len];
        this.measureCursor++;
        if (!s.isCompleted && s.dirtySinceMeasure) {
          s.dirtySinceMeasure = false;
          this._evaluateSurfaceCleanliness(s, onSurfaceCompleted);
          break;
        }
      }
    }

    this.renderer.setRenderTarget(prevTarget);
    this.renderer.autoClear = prevAutoClear;
  }

  // Copies the mask into writeRT while water runs down, dries, and fills in around the edges of each part
  _dripInto(s, dt) {
    const u = this.dripMat.uniforms;
    u.uPrevMask.value = s.readRT.texture;
    u.uGutter.value = s.gutterRT.texture;
    u.uTexelSize.value.setScalar(1 / s.resolution);
    u.uDt.value = dt;
    u.uDripDirY.value = s.dripDirY;
    this.quadMesh.material = this.dripMat;
    this.renderer.setRenderTarget(s.writeRT);
    this.renderer.render(this.quadScene, this.orthoCam);
  }

  _drip(s, dt) {
    this._dripInto(s, dt);
    s.swap();
    if (s.onMaskSwapped) s.onMaskSwapped(s.readRT.texture);
  }

  flushPendingMeasurements(onSurfaceCompleted) {
    const prevTarget = this.renderer.getRenderTarget();
    const prevAutoClear = this.renderer.autoClear;
    this.renderer.autoClear = false;
    for (let i = 0; i < this.surfaces.length; i++) {
      const s = this.surfaces[i];
      if (!s.isCompleted && s.dirtySinceMeasure) {
        s.dirtySinceMeasure = false;
        this._evaluateSurfaceCleanliness(s, onSurfaceCompleted);
      }
    }
    this.renderer.setRenderTarget(prevTarget);
    this.renderer.autoClear = prevAutoClear;
  }

  _evaluateSurfaceCleanliness(s, onSurfaceCompleted) {
    const curSum = this._measureRawDirtSum(s);
    const pct = THREE.MathUtils.clamp(1.0 - curSum / s.initialDirtSum, 0, 1);
    s.cleanProgress = Math.max(s.cleanProgress, pct);

    // Auto-snap at 94% (sooner on the first job) so players get the iconic super-satisfying completion DING!
    if (s.cleanProgress >= s.doneAt) {
      this._snapCleanSurface(s);
      s.cleanProgress = 1.0;
      s.isCompleted = true;
      s.completionFlash = 1.0;
      if (onSurfaceCompleted) onSurfaceCompleted(s);
    }
  }

  _snapCleanSurface(s) {
    this.clearDirtMat.uniforms.uPrevMask.value = s.readRT.texture;
    this.quadMesh.material = this.clearDirtMat;
    this.renderer.setRenderTarget(s.writeRT);
    this.renderer.render(this.quadScene, this.orthoCam);
    s.swap();
    if (s.onMaskSwapped) s.onMaskSwapped(s.readRT.texture);
  }

  _measureRawDirtSum(s) {
    this.downsampleMat.uniforms.uMask.value = s.readRT.texture;
    this.quadMesh.material = this.downsampleMat;
    this.renderer.setRenderTarget(this.sampleRT);
    this.renderer.render(this.quadScene, this.orthoCam);
    this.renderer.readRenderTargetPixels(this.sampleRT, 0, 0, this.sampleSize, this.sampleSize, this.pixelBuffer);

    let sum = 0;
    for (let i = 0; i < this.pixelBuffer.length; i += 4) {
      if (s.countedCells && !s.countedCells[i / 4]) continue;
      sum += this.pixelBuffer[i] / 255.0;
    }
    return sum;
  }

  /**
   * Dirt that no player could ever reach (inside the cabin, under the seats) starts clean and is left out of the
   * percentage. Without this some jobs stop short of the finish line with nothing left to wash. Most of the nooks that
   * can only be hit from a narrow angle start clean too, and the rest stay dirty for players who like hunting for them.
   * Call it right after a job loads. With an eye position, only what can be washed from that spot stays dirty.
   */
  clearHardToReachDirt(obstacles, eye = null) {
    const N = this.sampleSize;
    const ray = new THREE.Raycaster();
    ray.firstHitOnly = true;
    // 0 = no angle reaches this spot, 1 = it is wide open from every side.
    const openness = (p, n) => {
      if (eye) {
        _reachDir.copy(eye).sub(p);
        const dist = _reachDir.length();
        const facing = _reachDir.divideScalar(dist).dot(n);
        if (facing < 0.28) return 0;
        ray.set(_tmpVec.copy(p).addScaledVector(_reachDir, 0.05), _reachDir);
        ray.far = dist;
        return ray.intersectObjects(obstacles, false).length === 0 ? facing : 0;
      }
      let open = 0;
      let all = 0;
      for (const [side, lift] of REACH_DIRECTIONS) {
        _reachDir.set(Math.cos(side), 0, Math.sin(side)).multiplyScalar(lift).add(n).normalize();
        if (_reachDir.dot(n) < 0.15) continue;
        all += _reachDir.dot(n);
        _reachEye.copy(p).addScaledVector(_reachDir, 2.0);
        if (_reachEye.y < 0.52 || _reachEye.y > 4.85) {
          // The camera stays between knee height and a raised platform, so look from the closest height it can have.
          _reachEye.y = THREE.MathUtils.clamp(_reachEye.y, 0.52, 4.85);
        }
        _reachDir.copy(_reachEye).sub(p);
        const dist = _reachDir.length();
        _reachDir.divideScalar(dist);
        const facing = _reachDir.dot(n);
        if (facing < 0.15) continue;
        ray.set(_tmpVec.copy(p).addScaledVector(_reachDir, 0.05), _reachDir);
        ray.far = dist;
        if (ray.intersectObjects(obstacles, false).length === 0) open += facing;
      }
      return all > 0 ? open / all : 0;
    };

    const prevTarget = this.renderer.getRenderTarget();
    const prevAutoClear = this.renderer.autoClear;
    this.renderer.autoClear = true;
    for (const s of this.surfaces) {
      const { position, uv } = s.mesh.geometry.attributes;
      const index = s.mesh.geometry.index;
      const tris = (index ? index.count : position.count) / 3;
      const cells = new Uint8Array(N * N);
      const open = new Float32Array(N * N).fill(-1);
      const keep = new Float32Array(N * N).fill(-1);
      const P = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
      const point = new THREE.Vector3();
      const normal = new THREE.Vector3();
      let counted = 0;
      for (let t = 0; t < tris; t++) {
        const ids = [0, 1, 2].map((k) => (index ? index.getX(t * 3 + k) : t * 3 + k));
        const [u0, u1, u2] = ids.map((i) => uv.getX(i) * N - 0.5);
        const [v0, v1, v2] = ids.map((i) => uv.getY(i) * N - 0.5);
        const area = (u1 - u0) * (v2 - v0) - (u2 - u0) * (v1 - v0);
        if (Math.abs(area) < 1e-9) continue;
        let placed = false;
        for (let y = Math.max(0, Math.ceil(Math.min(v0, v1, v2))); y <= Math.min(N - 1, Math.max(v0, v1, v2)); y++) {
          for (let x = Math.max(0, Math.ceil(Math.min(u0, u1, u2))); x <= Math.min(N - 1, Math.max(u0, u1, u2)); x++) {
            if (open[y * N + x] > 0) continue;
            const b = ((x - u0) * (v2 - v0) - (u2 - u0) * (y - v0)) / area;
            const c = ((u1 - u0) * (y - v0) - (x - u0) * (v1 - v0)) / area;
            if (b < 0 || c < 0 || b + c > 1) continue;
            if (!placed) {
              placed = true;
              P.forEach((p, k) => p.fromBufferAttribute(position, ids[k]).applyMatrix4(s.mesh.matrixWorld));
              normal.subVectors(P[1], P[0]).cross(_reachEye.subVectors(P[2], P[0])).normalize();
            }
            point.copy(P[0]).multiplyScalar(1 - b - c).addScaledVector(P[1], b).addScaledVector(P[2], c);
            const o = openness(point, normal);
            open[y * N + x] = o;
            keep[y * N + x] = !eye && o > 0.05 && isDirtyPocket(point) ? 1 : THREE.MathUtils.smoothstep(o, 0.1, 0.35);
            if (o > 0) {
              cells[y * N + x] = 1;
              counted++;
            }
          }
        }
      }
      // Parts made of slivers too small to sample keep the plain measurement.
      s.countedCells = counted >= 12 ? cells : null;
      if (s.mesh.geometry.attributes.color) this._thinDirtByReach(s);
      else if (s.countedCells) this._thinDirt(s, keep);
      s.initialDirtSum = Math.max(0.01, this._measureRawDirtSum(s));
    }
    this.renderer.setRenderTarget(prevTarget);
    this.renderer.autoClear = prevAutoClear;
  }

  _thinDirt(s, keep) {
    const N = this.sampleSize;
    // Spread values past the edges of each UV island, so blending between cells never picks up an empty one.
    for (let pass = 0; pass < 3; pass++) {
      const from = keep.slice();
      for (let i = 0; i < from.length; i++) {
        if (from[i] >= 0) continue;
        const x = i % N;
        const near = [x > 0 ? from[i - 1] : -1, x < N - 1 ? from[i + 1] : -1, from[i - N] ?? -1, from[i + N] ?? -1].filter((v) => v >= 0);
        if (near.length) keep[i] = near.reduce((a, b) => a + b) / near.length;
      }
    }
    const map = new THREE.DataTexture(Uint8Array.from(keep, (v) => (v < 0 ? 255 : Math.round(v * 255))), N, N, THREE.RedFormat);
    map.minFilter = map.magFilter = THREE.LinearFilter;
    map.needsUpdate = true;
    this.thinDirtMat.uniforms.uPrevMask.value = s.readRT.texture;
    this.thinDirtMat.uniforms.uKeep.value = map;
    this.quadMesh.material = this.thinDirtMat;
    this.renderer.setRenderTarget(s.writeRT);
    this.renderer.render(this.quadScene, this.orthoCam);
    map.dispose();
    s.swap();
    if (s.onMaskSwapped) s.onMaskSwapped(s.readRT.texture);
  }

  _thinDirtByReach(s) {
    this.thinByReachMat.uniforms.uPrevMask.value = s.readRT.texture;
    this.thinByReachMat.uniforms.uModelMatrix.value.copy(s.mesh.matrixWorld);
    s.uvMesh.material = this.thinByReachMat;
    this.renderer.setRenderTarget(s.writeRT);
    this.renderer.render(s.uvScene, s.uvCamera);
    s.swap();
    this._drip(s, 0); // fills in around the edges
  }

  getOverallProgress() {
    if (this.surfaces.length === 0) return 0;
    let weighted = 0;
    let totalW = 0;
    for (const s of this.surfaces) {
      weighted += s.cleanProgress * s.rewardShare;
      totalW += s.rewardShare;
    }
    return totalW > 0 ? weighted / totalW : 0;
  }

  clearAll() {
    for (const s of this.surfaces) {
      s.dispose();
    }
    this.surfaces.length = 0;
    this.measureCursor = 0;
  }

  dispose() {
    this.clearAll();
    this.sampleRT.dispose();
    this.quadGeo.dispose();
    this.dripMat.dispose();
    this.initMat.dispose();
    this.coverMat.dispose();
    this.gutterMat.dispose();
    this.brushMat.dispose();
    this.clearDirtMat.dispose();
    this.downsampleMat.dispose();
  }
}

const _tmpVec = new THREE.Vector3();
const _reachDir = new THREE.Vector3();
// About one nook in three keeps its dirt, decided by where it is, so it is the same nook every time.
const isDirtyPocket = (p) => {
  const h = Math.sin(Math.floor(p.x / 0.8) * 127.1 + Math.floor(p.y / 0.8) * 311.7 + Math.floor(p.z / 0.8) * 74.7) * 43758.5453;
  return h - Math.floor(h) < 0.35;
};
const _reachEye = new THREE.Vector3();
// Straight out from the surface first, then leaning to each side: [angle, how far to lean].
const REACH_DIRECTIONS = [[0, 0], ...[0.6, 1.6].flatMap((lean) => [0, 1, 2, 3, 4, 5].map((i) => [(i * Math.PI) / 3, lean]))];
