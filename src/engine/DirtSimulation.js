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
varying vec2 vUv;

void main() {
  vec4 cur = texture2D(uPrevMask, vUv);

  // Sample slightly "above" in UV space to pull water film & soap downward by gravity
  vec2 aboveUv = clamp(vUv + vec2(0.0, uDripDirY * uTexelSize.y * 1.45), 0.001, 0.999);
  vec2 aboveL  = clamp(vUv + vec2(-uTexelSize.x * 0.7, uDripDirY * uTexelSize.y * 1.25), 0.001, 0.999);
  vec2 aboveR  = clamp(vUv + vec2( uTexelSize.x * 0.7, uDripDirY * uTexelSize.y * 1.25), 0.001, 0.999);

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

  // Tough green marine algae & calcified barnacle crust ONLY grows on submerged zones!
  float crustZone = 0.0;
  if (uDirtStyle > 3.5) {
    // Boat trailer: dipped briefly at ramp — road mud & silt ONLY, NEVER barnacles or algae!
    crustZone = 0.0;
  } else if (uDirtStyle > 0.5 && uDirtStyle < 2.5) {
    // Ocean buoy & dredged cannon were deeply submerged
    crustZone = mix(0.55, 1.0, clamp(belowWaterline + 0.45 * n1, 0.0, 1.0));
  } else {
    // Boats: heavy algae & calcified barnacles strictly below & along the waterline band;
    // zero barnacles up on the dry topsides, gunwale, or T-top hardtop!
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
  float maxInfluenceRadius = max(0.45, dist * uFanHalfAngle * 2.1 + 0.35);
  if (distToHit > maxInfluenceRadius) discard;

  // Surface facing check (must face toward incoming water stream)
  vec3 rayToFrag = toFrag / dist;
  vec3 wn = normalize(vWorldNormal);
  float facing = dot(wn, -rayToFrag);
  if (facing <= 0.04) discard;

  // Depth slab check around hit plane along spray direction so opposite walls aren't hit while curved chines clean smoothly
  float alongSpray = dot(vWorldPos - uHitPoint, uSprayDir);
  if (abs(alongSpray) > 1.10) discard;

  // Project onto nozzle fan axes
  float forward = dot(toFrag, uSprayDir);
  if (forward <= 0.05) discard;

  float uCoord = dot(toFrag, uFanRight) / forward;
  float vCoord = dot(toFrag, uFanUp) / forward;

  float coreWeight = 0.0;
  float splashHalo = 0.0;

  if (uIsTurbo > 0.5) {
    // Spinning 0-degree high-pressure beam orbiting on a cone
    float orbitR = uFanHalfAngle * 0.62;
    vec2 beamCenter = vec2(cos(uTurboAngle), sin(uTurboAngle)) * orbitR;
    vec2 prevCenter = vec2(cos(uTurboAngle - 0.55), sin(uTurboAngle - 0.55)) * orbitR;
    // Distance to short arc segment so fast spin never leaves gaps
    vec2 pa = vec2(uCoord, vCoord) - prevCenter;
    vec2 ba = beamCenter - prevCenter;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
    float dArc = length(pa - ba * h);
    coreWeight = 1.0 - smoothstep(0.018, 0.046, dArc);
    splashHalo = 1.0 - smoothstep(0.04, uFanHalfAngle * 1.65, length(vec2(uCoord, vCoord)));
  } else {
    // Flat fan blade (40, 25, 15) or circular pinpoint (0)
    float normU = abs(uCoord) / max(uFanHalfAngle, 0.012);
    float normV = abs(vCoord) / max(uFanThickness, 0.012);
    // Crisp flat-chisel profile with slight organic water-filament breakup at edges
    float edgeNoise = (noise3(vWorldPos * 26.0 + vec3(uTime * 3.0)) - 0.5) * 0.16;
    float bladeDist = max(normU, normV) + edgeNoise;
    // Soft rounded corners
    float cornerDist = length(vec2(max(normU - 0.72, 0.0) / 0.28, normV));
    float d = mix(bladeDist, cornerDist, 0.35);
    coreWeight = 1.0 - smoothstep(0.68, 1.08, d);

    // Wider misty wetting splash halo around the active jet
    float haloDist = length(vec2(uCoord / max(uFanHalfAngle * 1.75, 0.08), vCoord / max(uFanThickness * 3.8, 0.09)));
    splashHalo = (1.0 - smoothstep(0.35, 1.25, haloDist));
  }

  if (coreWeight <= 0.001 && splashHalo <= 0.001) discard;

  vec4 cur = texture2D(uPrevMask, vUv);
  float silt = cur.r;
  float crust = cur.g;
  float wet = cur.b;
  float soap = cur.a;

  // Real physical standoff distance dropoff: crisp power up close, still responsive at working range
  float standoffAtten = 1.0 / (1.0 + 0.085 * dist * dist);
  // Grazing impact reduces normal shear force
  float angleFactor = pow(clamp(facing, 0.0, 1.0), 0.55);
  float impactStress = uPower * standoffAtten * angleFactor * coreWeight;

  // High-frequency fracture noise makes dirt chip/peel realistically instead of airbrushing
  float microFracture = 0.78 + 0.44 * noise3(vWorldPos * 34.0);

  if (uIsSoap > 0.5) {
    // Bio-foam cannon coats the surface in clinging suds and gently wets it
    float addSoap = (coreWeight * 0.95 + splashHalo * 0.45) * uDt * 4.5 * standoffAtten;
    soap = clamp(soap + addSoap, 0.0, 1.0);
    wet = clamp(wet + (coreWeight * 0.55 + splashHalo * 0.4) * uDt * 2.8, 0.0, 1.0);
    // Slight soft rinse of loose surface dust
    silt = max(0.0, silt - impactStress * uSoftCut * uDt * 0.8);
  } else {
    // Soap pre-soak dramatically softens tough marine algae & barnacle adhesion!
    float soapSoftener = 1.0 + soap * 2.6;

    // Soft harbor silt shears off briskly with a razor-sharp clean edge
    float softRemove = impactStress * uSoftCut * microFracture * uDt * 9.5;
    silt = max(0.0, silt - softRemove);

    // Tough marine algae & barnacles shear off crisply with higher PSI / narrower nozzle / soap
    float crustThreshold = 0.20 * uHardness / soapSoftener;
    float effectiveHardStress = max(0.0, impactStress * uHardCut * soapSoftener - crustThreshold * 0.28);
    float hardRemove = effectiveHardStress * microFracture * uDt * 6.2 / max(uHardness * 0.7, 0.45);
    crust = max(0.0, crust - hardRemove);

    // Snap faint residue cleanly so sharp chisel lines shine immediately
    if (silt < 0.09 && coreWeight > 0.35) silt = 0.0;
    if (crust < 0.09 && coreWeight > 0.35 && effectiveHardStress > 0.03) crust = 0.0;

    // Water blasts soap away into frothy rinse runoff
    soap = max(0.0, soap - (coreWeight * 3.0 + splashHalo * 0.7) * uDt * 2.2);

    // Intense glossy water film spreads over impact & splash halo
    float addWet = (coreWeight * 3.6 + splashHalo * 1.25) * uDt * 2.8 * standoffAtten;
    wet = clamp(wet + addWet, 0.0, 1.0);
  }

  gl_FragColor = vec4(silt, crust, wet, soap);
}
`;

// Snap-clean pass when a component hits >= 97.5% clean so no hidden 0.1% speck remains
const CLEAR_DIRT_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uPrevMask;
varying vec2 vUv;
void main() {
  vec4 cur = texture2D(uPrevMask, vUv);
  gl_FragColor = vec4(0.0, 0.0, max(cur.b, 0.65), 0.0);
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

    this.cleanProgress = 0; // 0..1
    this.initialDirtSum = 1;
    this.isCompleted = false;
    this.completionFlash = 0;
    this.hasActiveWater = false;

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
        uTexelSize: { value: new THREE.Vector2(1 / 512, 1 / 512) },
        uDt: { value: 0.016 },
        uDripDirY: { value: 1.0 }
      },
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

    surface.uvMesh.material = this.initMat;

    // Render initial world-space dirt onto readRT
    this.renderer.setRenderTarget(surface.readRT);
    this.renderer.clear();
    this.renderer.render(surface.uvScene, surface.uvCamera);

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
    this.brushMat.uniforms.uIsSoap.value = isSoap ? 1.0 : 0.0;
    this.brushMat.uniforms.uIsTurbo.value = isTurbo ? 1.0 : 0.0;
    this.brushMat.uniforms.uTurboAngle.value = turboAngle;
    this.brushMat.uniforms.uDt.value = dt;
    this.brushMat.uniforms.uTime.value = elapsedTime;

    const hitDist = nozzlePos.distanceTo(hitPoint);
    const hitBoundingRadius = Math.max(0.55, hitDist * fanHalfAngle * 1.9 + 0.35);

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
      this.dripMat.uniforms.uPrevMask.value = s.readRT.texture;
      this.dripMat.uniforms.uTexelSize.value.set(1 / s.resolution, 1 / s.resolution);
      this.dripMat.uniforms.uDt.value = dt;
      this.dripMat.uniforms.uDripDirY.value = s.dripDirY;
      this.quadMesh.material = this.dripMat;

      this.renderer.autoClear = false;
      this.renderer.setRenderTarget(s.writeRT);
      this.renderer.render(this.quadScene, this.orthoCam);

      // 2. Stamp UV-projected brush directly over writeRT reading from readRT
      s.mesh.updateWorldMatrix(true, false);
      this.brushMat.uniforms.uPrevMask.value = s.readRT.texture;
      this.brushMat.uniforms.uModelMatrix.value.copy(s.mesh.matrixWorld);
      s.uvMesh.material = this.brushMat;
      this.renderer.render(s.uvScene, s.uvCamera);

      s.swap();
      s.hasActiveWater = true;
      s.wetRemainingSec = 36.0;

      // Update bound material uniform immediately
      if (s.onMaskSwapped) s.onMaskSwapped(s.readRT.texture);
    }

    this.renderer.setRenderTarget(prevTarget);
    this.renderer.autoClear = prevAutoClear;
  }

  /**
   * Step gravity water dripping & evaporation across wet surfaces and periodically measure cleanliness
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

      this.dripMat.uniforms.uPrevMask.value = s.readRT.texture;
      this.dripMat.uniforms.uTexelSize.value.set(1 / s.resolution, 1 / s.resolution);
      this.dripMat.uniforms.uDt.value = dripDt;
      this.dripMat.uniforms.uDripDirY.value = s.dripDirY;
      this.quadMesh.material = this.dripMat;

      this.renderer.setRenderTarget(s.writeRT);
      this.renderer.render(this.quadScene, this.orthoCam);
      s.swap();
      if (s.onMaskSwapped) s.onMaskSwapped(s.readRT.texture);
    }

    // Round-robin cleanliness readback (1 surface every 130ms -> ~0.05ms cost, zero stutter!)
    this.measureTimer += dt;
    if (this.surfaces.length > 0 && this.measureTimer >= 0.13) {
      this.measureTimer = 0;
      const s = this.surfaces[this.measureCursor % this.surfaces.length];
      this.measureCursor++;

      if (!s.isCompleted) {
        const curSum = this._measureRawDirtSum(s);
        const pct = THREE.MathUtils.clamp(1.0 - curSum / s.initialDirtSum, 0, 1);
        s.cleanProgress = Math.max(s.cleanProgress, pct);

        // Auto-snap at 96.5% so players get the iconic super-satisfying completion DING!
        if (s.cleanProgress >= 0.965) {
          this._snapCleanSurface(s);
          s.cleanProgress = 1.0;
          s.isCompleted = true;
          s.completionFlash = 1.0;
          if (onSurfaceCompleted) onSurfaceCompleted(s);
        }
      }
    }

    this.renderer.setRenderTarget(prevTarget);
    this.renderer.autoClear = prevAutoClear;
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
      sum += this.pixelBuffer[i] / 255.0;
    }
    return sum;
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
    this.brushMat.dispose();
    this.clearDirtMat.dispose();
    this.downsampleMat.dispose();
  }
}

const _tmpVec = new THREE.Vector3();
