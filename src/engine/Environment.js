import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/**
 * Coastal Dry-Dock Boatyard Environment
 * - Poly Haven CC0 bell_park_pier_1k.hdr for photorealistic IBL sky & reflections
 * - Poly Haven CC0 anti_slip_concrete PBR slipway with real-time dynamic wet puddles
 * - Custom Gerstner-wave harbor ocean shader with sun glitter & shoreline foam
 * - Dock pilings, mooring cleats, rolling pressure-washer pump unit, & CC0 lifebuoy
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
  // High-frequency capillary surface ripples
  vec2 p = vWorldPos.xz;
  float r1 = noise2(p * 1.6 + vec2(uTime * 0.45, uTime * 0.25));
  float r2 = noise2(p * 3.8 - vec2(uTime * 0.35, -uTime * 0.52));
  vec3 N = normalize(vWaveNormal + vec3((r1 - 0.5) * 0.14, 0.0, (r2 - 0.5) * 0.14));

  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);
  vec3 H = normalize(L + V);

  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 4.2);
  vec3 deepWater = vec3(0.015, 0.09, 0.14);
  vec3 shallowTeal = vec3(0.04, 0.22, 0.27);
  vec3 skyReflect = vec3(0.56, 0.76, 0.92);

  // Shallow water near the concrete slipway edge (x in [-11..11], z in [-11..11])
  float distToPier = max(abs(p.x) - 10.6, abs(p.y) - 10.6);
  float shallowFactor = 1.0 - smoothstep(0.0, 14.0, max(0.0, distToPier));
  vec3 waterCol = mix(deepWater, shallowTeal, shallowFactor * 0.75);
  waterCol = mix(waterCol, skyReflect, clamp(0.14 + fresnel * 0.78, 0.0, 0.9));

  // Crisp sun specular sparkle across harbor waves
  float spec = pow(max(dot(N, H), 0.0), 220.0) * 2.6 + pow(max(dot(N, H), 0.0), 28.0) * 0.22;
  waterCol += vec3(1.0, 0.96, 0.86) * spec;

  // Shoreline lapping foam near concrete seawall
  float shoreWave = sin(distToPier * 3.5 - uTime * 2.6 + r1 * 3.0) * 0.5 + 0.5;
  float foam = (1.0 - smoothstep(0.0, 2.2, max(0.0, distToPier))) * smoothstep(0.35, 0.85, shoreWave * r2 + 0.35);
  waterCol = mix(waterCol, vec3(0.92, 0.96, 0.99), clamp(foam * 0.85, 0.0, 0.9));

  // Distance horizon haze blend
  float dist = length(cameraPosition.xz - vWorldPos.xz);
  float fog = smoothstep(55.0, 175.0, dist);
  waterCol = mix(waterCol, vec3(0.70, 0.82, 0.91), fog);

  gl_FragColor = vec4(waterCol, 1.0);
}
`;

export class DryDockEnvironment {
  constructor(scene, renderer, waterSystem) {
    this.scene = scene;
    this.renderer = renderer;
    this.waterSystem = waterSystem;
    this.sunDirection = new THREE.Vector3(0.58, 0.64, 0.50).normalize();
    this.groundMesh = null;
    this.pumpTankMesh = null;
    this.oceanMat = null;

    this._setupLighting();
    this._setupSkyAndHDRI();
    this._buildSlipwayConcrete();
    this._buildHarborOcean();
    this._buildDockProps();
  }

  _setupLighting() {
    this.scene.fog = new THREE.FogExp2(0xc4d8e8, 0.0042);

    // Crisp coastal sun casting soft shadows across the boat hull and slipway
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

    // Sky / ocean bounce fill
    const hemi = new THREE.HemisphereLight(0xaad4f5, 0x3a4a52, 0.72);
    this.scene.add(hemi);
  }

  _setupSkyAndHDRI() {
    // Immediate clean sunlit coastal background while HDRI streams in
    this.scene.background = new THREE.Color(0x9bc4e2);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    pmrem.compileEquirectangularShader();

    const rgbeLoader = new RGBELoader();
    rgbeLoader.load(
      './assets/hdr/bell_park_pier_1k.hdr',
      (hdrTex) => {
        hdrTex.mapping = THREE.EquirectangularReflectionMapping;
        const envRT = pmrem.fromEquirectangular(hdrTex);
        this.scene.environment = envRT.texture;
        this.scene.environmentIntensity = 0.92;
        this.scene.background = hdrTex;
        this.scene.backgroundBlurriness = 0.04;
        this.scene.backgroundIntensity = 0.95;
        pmrem.dispose();
      },
      undefined,
      () => {
        // Fallback procedural sky env if HDRI fails
        pmrem.dispose();
      }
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

    // Inject dynamic slipway wetness & reflective runoff puddles driven by WaterSystem!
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
           // Wet concrete darkens dramatically and becomes deep slate-gray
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

    // Main raised concrete boatyard pier pad (20m x 20m)
    const padGeo = new THREE.BoxGeometry(20, 1.3, 20);
    const pad = new THREE.Mesh(padGeo, concreteMat);
    pad.position.set(0, -0.65, 0);
    pad.receiveShadow = true;
    pad.name = 'slipway_concrete';
    this.scene.add(pad);
    this.groundMesh = pad;

    // Sloped concrete launch ramp extending down into the harbor water on the -Z side
    const rampGeo = new THREE.BoxGeometry(10, 0.5, 9.5);
    const ramp = new THREE.Mesh(rampGeo, concreteMat);
    ramp.position.set(0, -0.78, -13.6);
    ramp.rotation.x = 0.14;
    ramp.receiveShadow = true;
    this.scene.add(ramp);

    // Drainage grate strip right down the center of the wash bay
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
        uSunDir: { value: this.sunDirection }
      }
    });
    const ocean = new THREE.Mesh(oceanGeo, this.oceanMat);
    ocean.position.y = -1.18;
    this.scene.add(ocean);
  }

  _buildDockProps() {
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c4734, roughness: 0.9, metalness: 0.02 });
    const weatheredWoodMat = new THREE.MeshStandardMaterial({ color: 0x4a3d31, roughness: 0.94 });
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x262c34, roughness: 0.52, metalness: 0.78 });
    const yellowMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.42, metalness: 0.25 });
    const ropeMat = new THREE.MeshStandardMaterial({ color: 0xb99c6b, roughness: 0.95 });

    // Heavy timber seawall bumper beams around the pier perimeter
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

    // Creosote harbor pilings standing in the water & flanking the slipway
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

      // Coiled mooring rope around front pilings
      if (Math.abs(px) > 10 && Math.abs(pz) < 5) {
        const coil = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.045, 8, 20), ropeMat);
        coil.position.set(px, 1.35, pz);
        coil.rotation.x = Math.PI / 2;
        this.scene.add(coil);
      }
    }

    // Load real CC0 Harbor Mooring Bollards along the pier corners & ramp edges
    const gltfLoader = new GLTFLoader();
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
            if (c.isMesh) {
              c.castShadow = true;
              c.receiveShadow = true;
            }
          });
          this.scene.add(bol);
        }
      },
      undefined,
      () => {}
    );

    // Rolling Pressure-Washer Pump Cart parked on the concrete pad (changes color with active washer!)
    const cart = new THREE.Group();
    cart.position.set(5.4, 0, 4.4);
    cart.rotation.y = -0.7;

    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 0.95), ironMat);
    frame.position.y = 0.22;
    frame.castShadow = true;
    cart.add(frame);

    const wheelGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.09, 18);
    wheelGeo.rotateZ(Math.PI / 2);
    for (const wx of [-0.42, 0.42]) {
      const w = new THREE.Mesh(wheelGeo, ironMat);
      w.position.set(wx, 0.18, -0.25);
      w.castShadow = true;
      cart.add(w);
    }

    const tankMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.35, metalness: 0.25 });
    const tank = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.44, 0.62), tankMat);
    tank.position.set(0, 0.48, 0);
    tank.castShadow = true;
    cart.add(tank);
    this.pumpTankMesh = tank;

    // Brass triplex pump manifold + handle loop
    const brass = new THREE.MeshStandardMaterial({ color: 0xd4a246, roughness: 0.28, metalness: 0.88 });
    const manifold = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.22, 14), brass);
    manifold.rotation.z = Math.PI / 2;
    manifold.position.set(0, 0.34, 0.36);
    cart.add(manifold);

    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.022, 8, 18, Math.PI), ironMat);
    handle.position.set(0, 0.72, -0.42);
    handle.rotation.x = -0.35;
    cart.add(handle);

    this.scene.add(cart);

    // Load Poly Haven CC0 Lifebuoy model hung on a pier piling for authentic coastal realism
    gltfLoader.load(
      './assets/models/lifebuoy/lifebuoy_1k.gltf',
      (gltf) => {
        const buoy = gltf.scene;
        buoy.scale.setScalar(1.05);
        buoy.position.set(10.12, 1.38, -3.5);
        buoy.rotation.y = -Math.PI / 2;
        buoy.traverse((c) => {
          if (c.isMesh) {
            c.castShadow = true;
            c.receiveShadow = true;
          }
        });
        this.scene.add(buoy);
      },
      undefined,
      () => {}
    );
  }

  setWasherColor(hexColor) {
    if (this.pumpTankMesh) {
      this.pumpTankMesh.material.color.set(hexColor);
    }
  }

  update(elapsedTime) {
    if (this.oceanMat) {
      this.oceanMat.uniforms.uTime.value = elapsedTime;
    }
  }
}
