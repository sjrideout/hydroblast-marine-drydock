import * as THREE from 'three';

/**
 * Hyperrealistic Multi-Layer Power-Washer Water Rendering & Physics Engine
 *
 * Layers:
 *  1. Volumetric Dual-Plane Pressurized Fan Jet (high-speed scrolled water filaments,
 *     laminar-to-aerated transition, Mie sunlight forward-scattering, turbo helical spin)
 *  2. Surface Impact Hydraulic Sheet (tangent-aligned radial splash film at the contact line)
 *  3. Physics Ballistic Droplets (2,800 Newtonian splash droplets with normal reflection,
 *     gravity, air drag, and glassy sun-glint shader + 600 sheared algae/mud dirt flecks)
 *  4. Volumetric Backlit Aerosol Mist Cloud (280 soft animated coastal-wind mist sprites)
 *  5. Live Concrete Slipway Runoff Puddles & Expanding Ripple Rings
 */

const JET_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vNormalDir;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vNormalDir = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const JET_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uOpacity;
uniform float uIsSoap;
uniform float uHitContact;
uniform float uPsiFactor;
uniform vec3 uSunDir;

varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vNormalDir;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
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

float fbm2(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise2(p);
    p *= 2.08;
    a *= 0.5;
  }
  return v;
}

void main() {
  if (uOpacity <= 0.005) discard;

  // vUv.y = 0 at nozzle tip, 1 at impact end; vUv.x = 0..1 across fan width
  float along = vUv.y;
  float across = abs(vUv.x - 0.5) * 2.0; // 0 center, 1 edge

  // Anisotropic high-velocity water filaments screaming down the jet
  float speed = 16.0 + uPsiFactor * 8.0;
  float streak1 = fbm2(vec2(vUv.x * 14.0, along * 5.0 - uTime * speed));
  float streak2 = fbm2(vec2(vUv.x * 28.0 + 3.1, along * 11.0 - uTime * speed * 1.45));
  float fineMist = noise2(vec2(vUv.x * 46.0, along * 22.0 - uTime * speed * 1.8));
  float filaments = mix(streak1, streak2, 0.5) * 0.8 + fineMist * 0.2;

  // Fan profile: razor-dense pressurized core near orifice, atomized aerated feathers further out
  float edgeFeather = mix(0.28, 0.65, along);
  float edgeMask = 1.0 - smoothstep(1.0 - edgeFeather, 1.0, across + (filaments - 0.5) * 0.35);

  // Bright laminar core right out of the brass tip
  float coreDensity = exp(-along * 2.1) * (1.0 - smoothstep(0.0, 0.55, across));

  // Aerated turbulent spray body
  float bodyDensity = edgeMask * (0.28 + 0.72 * smoothstep(0.22, 0.78, filaments));

  // Impact contact hydraulic flare where stream slams into surface
  float impactFlare = uHitContact * smoothstep(0.84, 1.0, along) * (1.0 - across * 0.55) * (0.65 + 0.55 * streak2);

  // Soft fade right at orifice and at open-air far tip
  float startFade = smoothstep(0.0, 0.035, along);
  float endFade = mix(1.0 - smoothstep(0.65, 1.0, along), 1.0, uHitContact);

  float alpha = (coreDensity * 0.82 + bodyDensity * 0.52 + impactFlare * 0.72) * startFade * endFade * uOpacity;

  // Sunlight Mie forward-scattering (water spray glows dazzling white-gold toward the sun!)
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float sunScatter = pow(max(0.0, dot(-viewDir, normalize(uSunDir))), 3.0);
  float fresnel = pow(1.0 - abs(dot(normalize(vNormalDir), viewDir)), 1.6);

  vec3 waterBase = mix(vec3(0.74, 0.89, 0.98), vec3(0.96, 0.99, 1.0), clamp(coreDensity + filaments * 0.55, 0.0, 1.0));
  vec3 sunGlow = vec3(1.0, 0.97, 0.88) * (0.35 + sunScatter * 0.95);
  vec3 col = waterBase + sunGlow * (0.28 + 0.45 * fresnel);

  if (uIsSoap > 0.5) {
    col = mix(vec3(0.86, 0.94, 1.0), vec3(1.0, 1.0, 1.0), filaments);
    alpha = clamp(alpha * 1.45, 0.0, 0.94);
  }

  alpha = clamp(alpha, 0.0, 0.92);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

// Tangent-aligned surface hydraulic contact splash ring
const IMPACT_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const IMPACT_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uOpacity;
uniform float uIsSoap;
varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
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
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  float ang = atan(p.y, p.x);
  // Radial outward streaming sheet streaks
  float rays = noise2(vec2(ang * 5.0, r * 7.5 - uTime * 22.0));
  float rays2 = noise2(vec2(ang * 11.0 + 4.2, r * 12.0 - uTime * 30.0));
  float sheet = (rays * 0.6 + rays2 * 0.4);

  float ring = smoothstep(1.0, 0.25, r) * (0.45 + 0.75 * smoothstep(0.28, 0.85, sheet));
  float hotCore = exp(-r * r * 11.0) * 0.85;
  float alpha = clamp((ring * 0.65 + hotCore) * uOpacity, 0.0, 0.9);
  if (alpha < 0.01) discard;

  vec3 col = uIsSoap > 0.5 ? vec3(0.95, 0.98, 1.0) : mix(vec3(0.80, 0.93, 1.0), vec3(1.0), hotCore + sheet * 0.45);
  gl_FragColor = vec4(col, alpha);
}
`;

// Physics droplet shader: glassy liquid glints + velocity sparkle + mud/algae flecks
const DROPLET_VERT = /* glsl */ `
attribute float aSize;
attribute float aAlpha;
attribute vec3 aColor;
attribute float aKind; // 0 = water, 1 = foam, 2 = sheared dirt fleck

varying float vAlpha;
varying vec3 vColor;
varying float vKind;

void main() {
  vAlpha = aAlpha;
  vColor = aColor;
  vKind = aKind;
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPos;
  float dist = max(0.35, -mvPos.z);
  gl_PointSize = clamp(aSize * (340.0 / dist), 1.5, 42.0);
}
`;

const DROPLET_FRAG = /* glsl */ `
precision highp float;
varying float vAlpha;
varying vec3 vColor;
varying float vKind;

void main() {
  if (vAlpha <= 0.01) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;

  if (vKind > 2.5) {
    // Chunky pale calcified barnacle shell chip popping off the hull!
    float poly = max(abs(p.x) * 0.9 + abs(p.y) * 0.65, abs(p.y) * 0.95);
    if (poly > 0.82) discard;
    float shade = 0.72 + 0.35 * (1.0 - p.y);
    gl_FragColor = vec4(vColor * shade, vAlpha);
  } else if (vKind > 1.5) {
    // Organic sheared mud / algae fleck
    float mask = smoothstep(1.0, 0.35, r2);
    gl_FragColor = vec4(vColor, vAlpha * mask);
  } else if (vKind > 0.5) {
    // Frothy aerated soap bubble with specular dot
    float rim = smoothstep(0.3, 0.92, sqrt(r2));
    float spec = exp(-dot(p - vec2(-0.32, -0.32), p - vec2(-0.32, -0.32)) * 18.0);
    vec3 col = mix(vColor, vec3(1.0), rim * 0.45 + spec * 0.85);
    float mask = smoothstep(1.0, 0.65, r2);
    gl_FragColor = vec4(col, vAlpha * mask * (0.48 + 0.52 * rim + spec * 0.4));
  } else {
    // Hyperrealistic glassy water droplet: refracted sky tint + razor sun glint + Fresnel rim
    float r = sqrt(r2);
    float rim = smoothstep(0.35, 0.95, r);
    float glint = exp(-dot(p - vec2(-0.3, -0.35), p - vec2(-0.3, -0.35)) * 22.0);
    float core = 1.0 - smoothstep(0.0, 0.95, r);
    vec3 col = mix(vColor, vec3(1.0, 0.99, 0.96), clamp(glint * 1.15 + rim * 0.35, 0.0, 1.0));
    float alpha = vAlpha * smoothstep(1.0, 0.55, r2) * (0.35 + 0.45 * rim + 0.55 * glint + 0.25 * core);
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
  }
}
`;

// Volumetric backlit aerosol mist billboard shader with real anti-solar ~42° rainbow prism shimmer!
const MIST_VERT = /* glsl */ `
attribute float aSize;
attribute float aAlpha;
attribute float aSeed;

varying float vAlpha;
varying float vSeed;
varying vec3 vWorldPos;

void main() {
  vAlpha = aAlpha;
  vSeed = aSeed;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vec4 mvPos = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPos;
  float dist = max(0.4, -mvPos.z);
  gl_PointSize = clamp(aSize * (360.0 / dist), 4.0, 180.0);
}
`;

const MIST_FRAG = /* glsl */ `
precision highp float;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;
varying float vAlpha;
varying float vSeed;
varying vec3 vWorldPos;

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

// Smooth spectral rainbow palette for prism refraction inside fine sunlit mist
vec3 rainbowSpectrum(float t) {
  vec3 c = 0.5 + 0.5 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67)));
  return c;
}

void main() {
  if (vAlpha <= 0.004) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;

  float ang = vSeed * 6.283 + uTime * 0.35;
  mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
  vec2 rp = rot * p;
  float cloud = noise2(rp * 2.4 + vec2(vSeed * 13.0)) * 0.65 + noise2(rp * 5.2 - vec2(uTime * 0.4, vSeed * 7.0)) * 0.35;
  float softDisc = pow(1.0 - r2, 1.85);
  float alpha = softDisc * (0.45 + 0.55 * cloud) * vAlpha;

  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  vec3 sunD = normalize(uSunDir);
  float sunScatter = pow(max(0.0, dot(-viewDir, sunD)), 2.5);
  vec3 mistCol = mix(vec3(0.84, 0.92, 0.97), uSunColor, 0.32 + sunScatter * 0.62);

  // Real physical rainbow angle: ~42° from anti-solar axis (dot(viewDir, sunD) ~ 0.65..0.82)
  float antiSolarDot = dot(viewDir, sunD);
  float bowBand = exp(-pow((antiSolarDot - 0.74) * 11.5, 2.0)) * smoothstep(0.12, 0.45, sunD.y);
  if (bowBand > 0.01) {
    float spectralT = clamp((antiSolarDot - 0.64) * 5.0 + p.y * 0.14, 0.0, 1.0);
    mistCol = mix(mistCol, mistCol + rainbowSpectrum(spectralT) * 0.48, bowBand * 0.58);
  }

  gl_FragColor = vec4(mistCol, clamp(alpha, 0.0, 0.44));
}
`;

export class WaterSystem {
  constructor(scene, sunDirection) {
    this.scene = scene;
    this.sunDir = sunDirection.clone().normalize();

    this.group = new THREE.Group();
    this.scene.add(this.group);

    this._initJetMesh();
    this._initImpactSheet();
    this._initDroplets(3200);
    this._initMist(280);
    this._initSlipwayWetness();

    this.sprayOpacity = 0;
    this.turboAngle = 0;
    this.wetZones = [];
    this.totalSurfaceMl = 0;
    this.totalRunoffMlPerSec = 0;
    this.rippleEmitTimer = 0;
  }

  _initJetMesh() {
    // Dual crossed subdivided ribbons so the pressurized water fan is richly volumetric from any angle
    const segLen = 28;
    const segWid = 8;
    const vertsPerPlane = (segLen + 1) * (segWid + 1);
    const positions = new Float32Array(vertsPerPlane * 2 * 3);
    const normals = new Float32Array(vertsPerPlane * 2 * 3);
    const uvs = new Float32Array(vertsPerPlane * 2 * 2);
    const indices = [];

    for (let p = 0; p < 2; p++) {
      const baseV = p * vertsPerPlane;
      for (let iy = 0; iy <= segLen; iy++) {
        const ty = iy / segLen;
        for (let ix = 0; ix <= segWid; ix++) {
          const tx = ix / segWid;
          const idx = baseV + iy * (segWid + 1) + ix;
          uvs[idx * 2] = tx;
          uvs[idx * 2 + 1] = ty;
        }
      }
      for (let iy = 0; iy < segLen; iy++) {
        for (let ix = 0; ix < segWid; ix++) {
          const a = baseV + iy * (segWid + 1) + ix;
          const b = a + 1;
          const c = a + (segWid + 1);
          const d = c + 1;
          indices.push(a, c, b, b, c, d);
        }
      }
    }

    this.jetSegLen = segLen;
    this.jetSegWid = segWid;
    this.jetGeo = new THREE.BufferGeometry();
    this.jetGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.jetGeo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    this.jetGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    this.jetGeo.setIndex(indices);

    this.jetMat = new THREE.ShaderMaterial({
      vertexShader: JET_VERT,
      fragmentShader: JET_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uIsSoap: { value: 0 },
        uHitContact: { value: 0 },
        uPsiFactor: { value: 1.0 },
        uSunDir: { value: this.sunDir }
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.NormalBlending
    });

    this.jetMesh = new THREE.Mesh(this.jetGeo, this.jetMat);
    this.jetMesh.frustumCulled = false;
    this.jetMesh.renderOrder = 10;
    this.group.add(this.jetMesh);
  }

  _initImpactSheet() {
    const geo = new THREE.PlaneGeometry(1, 1);
    this.impactMat = new THREE.ShaderMaterial({
      vertexShader: IMPACT_VERT,
      fragmentShader: IMPACT_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uIsSoap: { value: 0 }
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -2
    });
    this.impactMesh = new THREE.Mesh(geo, this.impactMat);
    this.impactMesh.visible = false;
    this.impactMesh.renderOrder = 11;
    this.group.add(this.impactMesh);
  }

  _initDroplets(count) {
    this.dropCount = count;
    this.dropCursor = 0;

    this.dropPos = new Float32Array(count * 3);
    this.dropVel = new Float32Array(count * 3);
    this.dropAge = new Float32Array(count);
    this.dropLife = new Float32Array(count);
    this.dropSize = new Float32Array(count);
    this.dropAlpha = new Float32Array(count);
    this.dropColor = new Float32Array(count * 3);
    this.dropKind = new Float32Array(count);
    this.dropLife.fill(0);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.dropPos, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.dropSize, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.dropAlpha, 1));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.dropColor, 3));
    geo.setAttribute('aKind', new THREE.BufferAttribute(this.dropKind, 1));

    const mat = new THREE.ShaderMaterial({
      vertexShader: DROPLET_VERT,
      fragmentShader: DROPLET_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending
    });

    this.dropletPoints = new THREE.Points(geo, mat);
    this.dropletPoints.frustumCulled = false;
    this.dropletPoints.renderOrder = 12;
    this.group.add(this.dropletPoints);
  }

  _initMist(count) {
    this.mistCount = count;
    this.mistCursor = 0;

    this.mistPos = new Float32Array(count * 3);
    this.mistVel = new Float32Array(count * 3);
    this.mistAge = new Float32Array(count);
    this.mistLife = new Float32Array(count);
    this.mistSize = new Float32Array(count);
    this.mistBaseSize = new Float32Array(count);
    this.mistAlpha = new Float32Array(count);
    this.mistSeed = new Float32Array(count);
    for (let i = 0; i < count; i++) this.mistSeed[i] = Math.random();

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.mistPos, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.mistSize, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.mistAlpha, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(this.mistSeed, 1));

    this.mistMat = new THREE.ShaderMaterial({
      vertexShader: MIST_VERT,
      fragmentShader: MIST_FRAG,
      uniforms: {
        uSunDir: { value: this.sunDir },
        uSunColor: { value: new THREE.Vector3(1.0, 0.96, 0.88) },
        uTime: { value: 0 }
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending
    });

    this.mistPoints = new THREE.Points(geo, this.mistMat);
    this.mistPoints.frustumCulled = false;
    this.mistPoints.renderOrder = 13;
    this.group.add(this.mistPoints);
    this.puddleEvapAccum = 0;
  }

  setSunDirection(dir, sunColorRgb = [1.0, 0.96, 0.88]) {
    this.sunDir.copy(dir).normalize();
    this.jetMat.uniforms.uSunDir.value.copy(this.sunDir);
    this.mistMat.uniforms.uSunDir.value.copy(this.sunDir);
    this.mistMat.uniforms.uSunColor.value.set(sunColorRgb[0], sunColorRgb[1], sunColorRgb[2]);
  }

  _initSlipwayWetness() {
    // 256x256 dynamic wetness puddle map for the concrete dry-dock floor (-10..+10m)
    const size = 256;
    this.puddleCanvas = document.createElement('canvas');
    this.puddleCanvas.width = size;
    this.puddleCanvas.height = size;
    this.puddleCtx = this.puddleCanvas.getContext('2d');
    this.puddleCtx.fillStyle = '#000000';
    this.puddleCtx.fillRect(0, 0, size, size);

    // Seed a subtle damp drain zone under the boat cradle so the slipway feels authentic immediately
    const grad = this.puddleCtx.createRadialGradient(size * 0.5, size * 0.5, 6, size * 0.5, size * 0.5, size * 0.22);
    grad.addColorStop(0, 'rgba(255,255,255,0.45)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    this.puddleCtx.fillStyle = grad;
    this.puddleCtx.fillRect(0, 0, size, size);

    this.puddleTexture = new THREE.CanvasTexture(this.puddleCanvas);
    this.puddleTexture.wrapS = THREE.ClampToEdgeWrapping;
    this.puddleTexture.wrapT = THREE.ClampToEdgeWrapping;
    this.puddleTexture.needsUpdate = true;

    // Expanding circular water ripples on wet slipway floor
    this.maxRipples = 28;
    this.ripples = [];
    this.rippleGroup = new THREE.Group();
    const ringGeo = new THREE.RingGeometry(0.75, 1.0, 28);
    ringGeo.rotateX(-Math.PI / 2);
    for (let i = 0; i < this.maxRipples; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xe6f7ff,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const mesh = new THREE.Mesh(ringGeo, mat);
      mesh.visible = false;
      mesh.position.y = 0.015;
      this.rippleGroup.add(mesh);
      this.ripples.push({ mesh, age: 0, life: 0, maxR: 0.35 });
    }
    this.rippleCursor = 0;
    this.group.add(this.rippleGroup);
  }

  addSlipwayWetness(worldX, worldZ, radius = 0.75, strength = 0.08) {
    const size = this.puddleCanvas.width;
    // Map world [-10..10] -> [0..256]
    const u = (worldX + 10.0) / 20.0;
    const v = (worldZ + 10.0) / 20.0;
    if (u < 0 || u > 1 || v < 0 || v > 1) return;

    const px = u * size;
    const py = v * size;
    const pr = Math.max(3, (radius / 20.0) * size);

    const g = this.puddleCtx.createRadialGradient(px, py, 0, px, py, pr);
    g.addColorStop(0, `rgba(255,255,255,${strength})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    this.puddleCtx.fillStyle = g;
    this.puddleCtx.beginPath();
    this.puddleCtx.arc(px, py, pr, 0, Math.PI * 2);
    this.puddleCtx.fill();
    this.puddleTexture.needsUpdate = true;
  }

  spawnRipple(worldX, worldZ, maxR = 0.36) {
    if (Math.abs(worldX) > 9.5 || Math.abs(worldZ) > 9.5) return;
    const r = this.ripples[this.rippleCursor % this.maxRipples];
    this.rippleCursor++;
    r.age = 0;
    r.life = 0.55 + Math.random() * 0.35;
    r.maxR = maxR;
    r.mesh.position.set(worldX, 0.014, worldZ);
    r.mesh.scale.setScalar(0.04);
    r.mesh.visible = true;
  }

  _spawnDroplet(pos, vel, size, life, kind, r, g, b) {
    const i = this.dropCursor % this.dropCount;
    this.dropCursor++;
    const i3 = i * 3;
    this.dropPos[i3] = pos.x;
    this.dropPos[i3 + 1] = pos.y;
    this.dropPos[i3 + 2] = pos.z;
    this.dropVel[i3] = vel.x;
    this.dropVel[i3 + 1] = vel.y;
    this.dropVel[i3 + 2] = vel.z;
    this.dropAge[i] = 0;
    this.dropLife[i] = life;
    this.dropSize[i] = size;
    this.dropAlpha[i] = 0.9;
    this.dropKind[i] = kind;
    this.dropColor[i3] = r;
    this.dropColor[i3 + 1] = g;
    this.dropColor[i3 + 2] = b;
  }

  _spawnMist(pos, vel, baseSize, life) {
    const i = this.mistCursor % this.mistCount;
    this.mistCursor++;
    const i3 = i * 3;
    this.mistPos[i3] = pos.x;
    this.mistPos[i3 + 1] = pos.y;
    this.mistPos[i3 + 2] = pos.z;
    this.mistVel[i3] = vel.x;
    this.mistVel[i3 + 1] = vel.y;
    this.mistVel[i3 + 2] = vel.z;
    this.mistAge[i] = 0;
    this.mistLife[i] = life;
    this.mistBaseSize[i] = baseSize;
    this.mistSize[i] = baseSize * 0.45;
    this.mistAlpha[i] = 0.0;
  }

  /**
   * Update volumetric jet geometry, spawn physics splash droplets, mist, dirt flecks, and drips
   */
  update(dt, elapsedTime, state) {
    const {
      isSpraying,
      nozzlePos,
      sprayDir,
      fanRight,
      fanUp,
      hit,
      nozzle,
      washer,
      maxRange,
      strippingDirt
    } = state;

    this.jetMat.uniforms.uTime.value = elapsedTime;
    this.impactMat.uniforms.uTime.value = elapsedTime;
    this.mistMat.uniforms.uTime.value = elapsedTime;

    const targetOpacity = isSpraying ? 1.0 : 0.0;
    this.sprayOpacity += (targetOpacity - this.sprayOpacity) * Math.min(1, dt * 22);

    this.jetMat.uniforms.uOpacity.value = this.sprayOpacity;
    this.jetMat.uniforms.uIsSoap.value = nozzle.isSoap ? 1.0 : 0.0;
    this.jetMat.uniforms.uPsiFactor.value = washer.psi / 2500;
    this.impactMat.uniforms.uIsSoap.value = nozzle.isSoap ? 1.0 : 0.0;

    if (nozzle.isTurbo && isSpraying) {
      this.turboAngle += dt * 34.0;
    }

    const hasHit = Boolean(hit && hit.distance <= maxRange);
    this.jetMat.uniforms.uHitContact.value = hasHit ? 1.0 : 0.0;

    // 1. Update dual crossed volumetric jet ribbon geometry
    if (this.sprayOpacity > 0.01) {
      this.jetMesh.visible = true;
      const streamLen = hasHit ? Math.max(0.18, hit.distance) : maxRange * 0.92;
      const posAttr = this.jetGeo.attributes.position;
      const normAttr = this.jetGeo.attributes.normal;
      const posArr = posAttr.array;
      const normArr = normAttr.array;

      const segLen = this.jetSegLen;
      const segWid = this.jetSegWid;
      const vertsPerPlane = (segLen + 1) * (segWid + 1);

      // Compute turbo orbit offset if active
      const orbitR = nozzle.isTurbo ? nozzle.fanHalfAngle * 0.58 : 0;
      const effDir = _v1.copy(sprayDir);
      if (nozzle.isTurbo) {
        effDir
          .addScaledVector(fanRight, Math.cos(this.turboAngle) * orbitR)
          .addScaledVector(fanUp, Math.sin(this.turboAngle) * orbitR)
          .normalize();
      }

      const halfWidthSlope = nozzle.isTurbo ? 0.028 : nozzle.fanHalfAngle;
      const halfThickSlope = nozzle.isTurbo ? 0.028 : Math.max(nozzle.fanThickness * 0.65, 0.018);

      for (let p = 0; p < 2; p++) {
        const baseV = p * vertsPerPlane;
        const axis = p === 0 ? fanRight : fanUp;
        const normalAxis = p === 0 ? fanUp : fanRight;
        const spreadSlope = p === 0 ? halfWidthSlope : halfThickSlope;

        for (let iy = 0; iy <= segLen; iy++) {
          const t = iy / segLen;
          const d = t * streamLen;
          // Realistic gravity droop when spraying freely into air (minimal droop when pressurized jet hits closely)
          const gravDrop = hasHit ? t * t * 0.015 * streamLen : t * t * 0.14 * streamLen;
          const halfW = 0.008 + d * spreadSlope * (1.0 + (hasHit && t > 0.88 ? (t - 0.88) * 3.8 : 0.0));

          const cx = nozzlePos.x + effDir.x * d;
          const cy = nozzlePos.y + effDir.y * d - gravDrop;
          const cz = nozzlePos.z + effDir.z * d;

          for (let ix = 0; ix <= segWid; ix++) {
            const s = (ix / segWid) * 2.0 - 1.0;
            const idx = (baseV + iy * (segWid + 1) + ix) * 3;
            posArr[idx] = cx + axis.x * s * halfW;
            posArr[idx + 1] = cy + axis.y * s * halfW;
            posArr[idx + 2] = cz + axis.z * s * halfW;

            normArr[idx] = normalAxis.x;
            normArr[idx + 1] = normalAxis.y;
            normArr[idx + 2] = normalAxis.z;
          }
        }
      }
      posAttr.needsUpdate = true;
      normAttr.needsUpdate = true;
    } else {
      this.jetMesh.visible = false;
    }

    // 2. Surface Impact Hydraulic Sheet + Physics Splash Emission
    if (isSpraying && hasHit) {
      const hitNormal = hit.worldNormal;
      const impactSpan = Math.max(0.14, hit.distance * (nozzle.isTurbo ? 0.11 : nozzle.fanHalfAngle) * 2.3);
      this.impactMesh.visible = true;
      this.impactMesh.position.copy(hit.point).addScaledVector(hitNormal, 0.016);
      // Orient sheet flat against hit surface
      _q1.setFromUnitVectors(_zAxis, hitNormal);
      this.impactMesh.quaternion.copy(_q1);
      this.impactMesh.scale.set(impactSpan * 1.15, Math.max(0.14, impactSpan * (nozzle.isTurbo ? 1.15 : 0.58)), 1);
      this.impactMat.uniforms.uOpacity.value = this.sprayOpacity * 0.85;

      // Reflect spray vector across surface normal for true physical ricochet spray!
      _reflect.copy(sprayDir).reflect(hitNormal).normalize();
      const tangentA = _v2.crossVectors(hitNormal, fanRight);
      if (tangentA.lengthSq() < 0.01) tangentA.crossVectors(hitNormal, fanUp);
      tangentA.normalize();
      const tangentB = _v3.crossVectors(hitNormal, tangentA).normalize();

      const psiScale = Math.sqrt(washer.psi / 1800);
      const splashCount = Math.floor((24 + 18 * psiScale) * Math.min(dt * 60, 1.8));
      const isSoap = nozzle.isSoap;

      for (let i = 0; i < splashCount; i++) {
        // Spread spawn points across the actual fan impact blade!
        const fanOffset = (Math.random() - 0.5) * impactSpan * 0.72;
        _spawnPos.copy(hit.point)
          .addScaledVector(hitNormal, 0.025)
          .addScaledVector(fanRight, fanOffset * 0.65);

        const ang = Math.random() * Math.PI * 2;
        const speed = (1.6 + Math.random() * 4.4) * psiScale;
        const outward = 0.28 + Math.random() * 0.62;
        const tangential = 0.65 + Math.random() * 0.95;

        _spawnVel.set(0, 0, 0)
          .addScaledVector(_reflect, speed * 0.45)
          .addScaledVector(hitNormal, speed * outward * 0.55)
          .addScaledVector(tangentA, Math.cos(ang) * speed * tangential * 0.75)
          .addScaledVector(tangentB, Math.sin(ang) * speed * tangential * 0.75);
        _spawnVel.y += 0.55 + Math.random() * 0.9;

        const kind = isSoap ? 1.0 : 0.0;
        const sz = isSoap ? (0.045 + Math.random() * 0.06) : (0.024 + Math.random() * 0.042);
        const life = 0.28 + Math.random() * 0.55;
        // Dynamic dirty-to-clear wash water tint: murky olive-brown while stripping grime -> crystal glass water when clean!
        const murky = (!isSoap && strippingDirt && Math.random() < 0.55);
        this._spawnDroplet(
          _spawnPos,
          _spawnVel,
          sz,
          life,
          kind,
          isSoap ? 0.93 : murky ? 0.52 : 0.78,
          isSoap ? 0.96 : murky ? 0.58 : 0.92,
          isSoap ? 1.0  : murky ? 0.44 : 1.0
        );
      }

      // Sheared dirty mud / green marine algae flecks + calcified barnacle shell chips popping off!
      if (strippingDirt && !isSoap) {
        const fleckCount = Math.floor(8 * Math.min(dt * 60, 1.5));
        const inBarnacleBand = hit.point.y <= (state.waterlineY ?? 1.4) + 0.28 && state.canPopBarnacles;
        for (let i = 0; i < fleckCount; i++) {
          const ang = Math.random() * Math.PI * 2;
          const speed = (1.2 + Math.random() * 3.1) * psiScale;
          _spawnPos.copy(hit.point).addScaledVector(hitNormal, 0.02);
          _spawnVel.set(0, 0, 0)
            .addScaledVector(hitNormal, speed * 0.45)
            .addScaledVector(tangentA, Math.cos(ang) * speed * 0.85)
            .addScaledVector(tangentB, Math.sin(ang) * speed * 0.85);
          _spawnVel.y += 0.4 + Math.random() * 0.7;

          if (inBarnacleBand && Math.random() < 0.34) {
            // Chunky pale calcified barnacle shell chip popping cleanly off the hull!
            this._spawnDroplet(
              _spawnPos,
              _spawnVel,
              0.036 + Math.random() * 0.032,
              0.5 + Math.random() * 0.55,
              3.0,
              0.82,
              0.79,
              0.70
            );
          } else {
            const isAlgae = Math.random() > 0.45;
            this._spawnDroplet(
              _spawnPos,
              _spawnVel,
              0.028 + Math.random() * 0.038,
              0.35 + Math.random() * 0.55,
              2.0,
              isAlgae ? 0.14 : 0.26,
              isAlgae ? 0.26 : 0.22,
              isAlgae ? 0.10 : 0.14
            );
          }
        }
      }

      // Volumetric backlit mist clouds blooming off impact
      const mistSpawns = Math.max(1, Math.floor(3.5 * nozzle.mistAmount * Math.min(dt * 60, 1.5)));
      for (let i = 0; i < mistSpawns; i++) {
        _spawnPos.copy(hit.point)
          .addScaledVector(hitNormal, 0.08 + Math.random() * 0.12)
          .addScaledVector(fanRight, (Math.random() - 0.5) * impactSpan * 0.55);
        _spawnVel.set(
          hitNormal.x * (0.4 + Math.random() * 0.7) + 0.35, // gentle coastal breeze (+X)
          0.35 + Math.random() * 0.65,
          hitNormal.z * (0.4 + Math.random() * 0.7) + (Math.random() - 0.5) * 0.4
        );
        this._spawnMist(_spawnPos, _spawnVel, 0.55 + Math.random() * 0.75 * nozzle.mistAmount, 0.55 + Math.random() * 0.75);
      }

      // Deposit real washer flow (GPM -> mL/s) onto the struck vessel surface for physical drainage runoff!
      // Horizontal upward decks pool more water; vertical hull sides & undersides shed faster.
      if (hit.object && hit.object.userData && hit.object.userData.washSurface) {
        const flowMlPerSec = (washer.gpm || 1.8) * 63.09;
        const slopePool = THREE.MathUtils.clamp(hitNormal.y, 0, 1); // 0 vertical/under, 1 flat top deck
        const retentionFrac = 0.20 + 0.36 * slopePool;
        const depositedMl = flowMlPerSec * retentionFrac * dt;
        const capillaryMl = 12.0 + 18.0 * slopePool; // flat top holds a slightly thicker surface-tension puddle
        const maxPoolMl = 135.0 + 95.0 * slopePool;
        this._depositSurfaceWater(hit.point.x, hit.point.y, hit.point.z, depositedMl, capillaryMl, maxPoolMl);
      }

      // Accumulate wet runoff puddle on the concrete slipway below the hit point!
      this.addSlipwayWetness(hit.point.x, hit.point.z, 0.65 + impactSpan * 0.5, 0.055);
      this.rippleEmitTimer += dt;
      if (this.rippleEmitTimer > 0.065) {
        this.rippleEmitTimer = 0;
        this.spawnRipple(
          hit.point.x + (Math.random() - 0.5) * 1.1,
          hit.point.z + (Math.random() - 0.5) * 1.1,
          0.22 + Math.random() * 0.28
        );
      }
    } else {
      this.impactMesh.visible = false;
      // Still emit mist & mid-air spray droplets when shooting freely into the harbor breeze!
      if (isSpraying) {
        const farDist = maxRange * (0.55 + Math.random() * 0.35);
        _spawnPos.copy(nozzlePos).addScaledVector(sprayDir, farDist);
        _spawnPos.y -= 0.12 * farDist;
        _spawnVel.copy(sprayDir).multiplyScalar(3.5).add(new THREE.Vector3((Math.random() - 0.5) * 1.6, -0.4, (Math.random() - 0.5) * 1.6));
        this._spawnDroplet(_spawnPos, _spawnVel, 0.032, 0.55, nozzle.isSoap ? 1.0 : 0.0, 0.82, 0.94, 1.0);
        this._spawnMist(_spawnPos, new THREE.Vector3(0.55, 0.2, 0.15), 0.75, 0.65);
      }
    }

    // 3. Physical gravity runoff drainage: only wet zones with water ABOVE capillary retention drip,
    // slowing naturally as excess drains off and stopping completely once only thin capillary dampness remains!
    this._stepSurfaceRunoff(dt, state.dripBounds);

    // 4. Integrate physics droplets (Newtonian gravity + air drag + floor splash & ripple)
    const gravity = -9.81;
    const drag = Math.exp(-1.5 * dt);
    let activeDropCount = 0;
    for (let i = 0; i < this.dropCount; i++) {
      const life = this.dropLife[i];
      if (life <= 0) continue;
      const age = this.dropAge[i] + dt;
      if (age >= life) {
        this.dropLife[i] = 0;
        this.dropAlpha[i] = 0;
        continue;
      }
      activeDropCount++;
      this.dropAge[i] = age;
      const i3 = i * 3;
      this.dropVel[i3] *= drag;
      this.dropVel[i3 + 1] = this.dropVel[i3 + 1] * drag + gravity * dt;
      this.dropVel[i3 + 2] *= drag;

      this.dropPos[i3] += this.dropVel[i3] * dt;
      this.dropPos[i3 + 1] += this.dropVel[i3 + 1] * dt;
      this.dropPos[i3 + 2] += this.dropVel[i3 + 2] * dt;

      // Ground bounce & puddle ripple at y = 0.02
      if (this.dropPos[i3 + 1] <= 0.02) {
        this.dropPos[i3 + 1] = 0.02;
        if (Math.abs(this.dropVel[i3 + 1]) > 1.4 && Math.random() < 0.06) {
          this.spawnRipple(this.dropPos[i3], this.dropPos[i3 + 2], 0.18 + Math.random() * 0.16);
          this.addSlipwayWetness(this.dropPos[i3], this.dropPos[i3 + 2], 0.35, 0.025);
        }
        this.dropVel[i3 + 1] *= -0.18;
        this.dropVel[i3] *= 0.45;
        this.dropVel[i3 + 2] *= 0.45;
      }

      const t = age / life;
      this.dropAlpha[i] = (1.0 - t * t) * 0.9;
    }

    const dropsChanged = activeDropCount > 0 || (this.activeDroplets || 0) > 0;
    this.dropletPoints.visible = activeDropCount > 0;
    if (dropsChanged) {
      this.dropletPoints.geometry.attributes.position.needsUpdate = true;
      this.dropletPoints.geometry.attributes.aSize.needsUpdate = true;
      this.dropletPoints.geometry.attributes.aAlpha.needsUpdate = true;
      this.dropletPoints.geometry.attributes.aColor.needsUpdate = true;
      this.dropletPoints.geometry.attributes.aKind.needsUpdate = true;
    }

    // 5. Integrate volumetric mist sprites
    let activeMistCount = 0;
    for (let i = 0; i < this.mistCount; i++) {
      const life = this.mistLife[i];
      if (life <= 0) continue;
      const age = this.mistAge[i] + dt;
      if (age >= life) {
        this.mistLife[i] = 0;
        this.mistAlpha[i] = 0;
        continue;
      }
      activeMistCount++;
      this.mistAge[i] = age;
      const i3 = i * 3;
      this.mistPos[i3] += this.mistVel[i3] * dt;
      this.mistPos[i3 + 1] += this.mistVel[i3 + 1] * dt;
      this.mistPos[i3 + 2] += this.mistVel[i3 + 2] * dt;
      this.mistVel[i3] *= Math.pow(0.97, dt * 60);
      this.mistVel[i3 + 1] *= Math.pow(0.96, dt * 60);
      this.mistVel[i3 + 2] *= Math.pow(0.97, dt * 60);

      const t = age / life;
      const fadeIn = Math.min(1, t * 4.5);
      const fadeOut = 1.0 - t;
      this.mistAlpha[i] = fadeIn * fadeOut * fadeOut * 0.34;
      this.mistSize[i] = this.mistBaseSize[i] * (0.45 + t * 1.65);
    }

    const mistChanged = activeMistCount > 0 || (this.activeMist || 0) > 0;
    this.activeDroplets = activeDropCount;
    this.activeMist = activeMistCount;
    this.mistPoints.visible = activeMistCount > 0;

    if (mistChanged) {
      this.mistPoints.geometry.attributes.position.needsUpdate = true;
      this.mistPoints.geometry.attributes.aSize.needsUpdate = true;
      this.mistPoints.geometry.attributes.aAlpha.needsUpdate = true;
    }

    // 6. Animate expanding slipway puddle ripples
    for (let i = 0; i < this.maxRipples; i++) {
      const r = this.ripples[i];
      if (!r.mesh.visible) continue;
      r.age += dt;
      if (r.age >= r.life) {
        r.mesh.visible = false;
        continue;
      }
      const t = r.age / r.life;
      const easeOut = 1.0 - Math.pow(1.0 - t, 2.2);
      r.mesh.scale.setScalar(0.04 + easeOut * r.maxR);
      r.mesh.material.opacity = (1.0 - t) * 0.36;
    }
  }

  _depositSurfaceWater(x, y, z, depositedMl, capillaryMl, maxPoolMl) {
    if (depositedMl <= 0) return;
    // Merge into an existing nearby wet zone (within 0.55m horizontally) so pools aggregate realistically
    let nearest = null;
    let bestD2 = 0.55 * 0.55;
    for (let i = 0; i < this.wetZones.length; i++) {
      const zObj = this.wetZones[i];
      const dx = zObj.x - x;
      const dz = zObj.z - z;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestD2) {
        bestD2 = d2;
        nearest = zObj;
      }
    }

    if (nearest) {
      nearest.volumeMl = Math.min(maxPoolMl, nearest.volumeMl + depositedMl);
      nearest.capillaryMl = nearest.capillaryMl * 0.85 + capillaryMl * 0.15;
      nearest.x = nearest.x * 0.85 + x * 0.15;
      nearest.z = nearest.z * 0.85 + z * 0.15;
      nearest.topY = Math.max(nearest.topY, y);
    } else {
      if (this.wetZones.length >= 28) {
        // Evict the driest zone to keep bounded O(1) cost
        let driestIdx = 0;
        for (let i = 1; i < this.wetZones.length; i++) {
          if (this.wetZones[i].volumeMl < this.wetZones[driestIdx].volumeMl) driestIdx = i;
        }
        this.wetZones.splice(driestIdx, 1);
      }
      this.wetZones.push({
        x,
        z,
        topY: y,
        volumeMl: Math.min(maxPoolMl, depositedMl),
        capillaryMl,
        dripAccum: 0
      });
    }
  }

  _stepSurfaceRunoff(dt, dripBounds) {
    let totalMl = 0;
    let totalDrainRate = 0;

    for (let i = this.wetZones.length - 1; i >= 0; i--) {
      const zObj = this.wetZones[i];
      // Excess water above capillary surface-tension retention drains downward by gravity
      const excessMl = Math.max(0, zObj.volumeMl - zObj.capillaryMl);
      // Thin-film gravity drainage: heavier pools sheet off briskly, tapering smoothly to zero as film thins
      const drainMlPerSec = excessMl > 0.08 ? 0.44 * Math.pow(excessMl, 1.16) : 0;
      // Warm coastal breeze evaporation dries the remaining capillary sheen slowly
      const evapMlPerSec = 1.65;

      const drainedMl = Math.min(excessMl, drainMlPerSec * dt);
      zObj.volumeMl = Math.max(0, zObj.volumeMl - drainedMl - evapMlPerSec * dt);

      totalMl += zObj.volumeMl;
      totalDrainRate += drainMlPerSec;

      // Detach visible falling drips strictly proportional to actual drained water volume (~4.8 mL per visual drop)
      if (drainedMl > 0 && dripBounds) {
        zObj.dripAccum += drainedMl / 4.8;
        let spawns = 0;
        while (zObj.dripAccum >= 1.0 && spawns < 3) {
          zObj.dripAccum -= 1.0;
          spawns++;
          const dripX = THREE.MathUtils.clamp(zObj.x + (Math.random() - 0.5) * 0.24, dripBounds.minX, dripBounds.maxX);
          const dripZ = THREE.MathUtils.clamp(zObj.z + (Math.random() - 0.5) * 0.24, dripBounds.minZ, dripBounds.maxZ);
          const dripY = Math.min(zObj.topY, dripBounds.y + Math.random() * 0.28);
          _spawnPos.set(dripX, dripY, dripZ);
          _spawnVel.set((Math.random() - 0.5) * 0.1, -0.22 - Math.random() * 0.25, (Math.random() - 0.5) * 0.1);
          // Larger, heavier hanging drops when runoff slows down; brisker streams when soaked!
          const dropSize = 0.032 + Math.min(0.016, excessMl * 0.00025);
          this._spawnDroplet(_spawnPos, _spawnVel, dropSize, 0.9, 0.0, 0.84, 0.95, 1.0);
        }
      }

      if (zObj.volumeMl <= 0.05) {
        this.wetZones.splice(i, 1);
      }
    }

    this.totalSurfaceMl = totalMl;
    this.totalRunoffMlPerSec = totalDrainRate;

    // Gradually evaporate concrete slipway runoff puddles in the coastal breeze
    this.puddleEvapAccum += dt;
    if (this.puddleEvapAccum >= 0.45) {
      this.puddleEvapAccum = 0;
      const size = this.puddleCanvas.width;
      this.puddleCtx.fillStyle = 'rgba(0, 0, 0, 0.014)';
      this.puddleCtx.fillRect(0, 0, size, size);
      this.puddleTexture.needsUpdate = true;
    }
  }

  resetSlipwayWetness() {
    this.wetZones.length = 0;
    this.totalSurfaceMl = 0;
    this.totalRunoffMlPerSec = 0;
    const size = this.puddleCanvas.width;
    this.puddleCtx.fillStyle = '#000000';
    this.puddleCtx.fillRect(0, 0, size, size);
    const grad = this.puddleCtx.createRadialGradient(size * 0.5, size * 0.5, 6, size * 0.5, size * 0.5, size * 0.20);
    grad.addColorStop(0, 'rgba(255,255,255,0.35)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    this.puddleCtx.fillStyle = grad;
    this.puddleCtx.fillRect(0, 0, size, size);
    this.puddleTexture.needsUpdate = true;
  }
}

const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _reflect = new THREE.Vector3();
const _spawnPos = new THREE.Vector3();
const _spawnVel = new THREE.Vector3();
const _q1 = new THREE.Quaternion();
const _zAxis = new THREE.Vector3(0, 0, 1);
