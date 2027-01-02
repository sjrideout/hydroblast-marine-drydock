import * as THREE from 'three';

/**
 * Enhances any MeshPhysicalMaterial (or upgrades a MeshStandardMaterial) with:
 *  - Multi-layer procedural marine silt, green algae, calcified barnacles, & rust crust
 *  - Crisp 3D procedural height relief along eroded dirt edges & barnacle clusters
 *  - Physical wet-surface darkening + dynamic clearcoat mirror-sheen (clearcoat = 1.0)
 *  - Animated gravity-flowing water rivulets & micro-ripples on wet cleaned clearcoat
 *  - Iridescent frothy soap bio-foam bubbles
 *  - Pulsing Dirt Vision highlight & golden completion sparkle flash
 */

const WASH_PARS_VERT = /* glsl */ `
varying vec2 vWashUv;
varying vec3 vWashWorldPos;
varying vec3 vWashWorldNormal;
`;

const WASH_BODY_VERT = /* glsl */ `
vWashUv = uv;
vec4 washWp = modelMatrix * vec4(transformed, 1.0);
vWashWorldPos = washWp.xyz;
vWashWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
`;

const WASH_PARS_FRAG = /* glsl */ `
uniform sampler2D uWashMask;
uniform float uWashTime;
uniform float uDirtVision;
uniform float uCompleteFlash;
uniform float uDirtStyle;
uniform float uWaterlineY;
uniform float uPorosity; // 0.15 fiberglass, 0.48 painted metal, 0.65 wood/concrete

varying vec2 vWashUv;
varying vec3 vWashWorldPos;
varying vec3 vWashWorldNormal;

float wHash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float wNoise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(wHash31(i + vec3(0,0,0)), wHash31(i + vec3(1,0,0)), f.x),
        mix(wHash31(i + vec3(0,1,0)), wHash31(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(wHash31(i + vec3(0,0,1)), wHash31(i + vec3(1,0,1)), f.x),
        mix(wHash31(i + vec3(0,1,1)), wHash31(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

float wFbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * wNoise3(p);
    p *= 2.07;
    a *= 0.5;
  }
  return v;
}

// Fast 9-tap cellular Voronoi in projected world coordinates (3x faster than 27-tap 3D with identical crisp detail)
float wVoronoiFast(vec3 x) {
  vec2 p = x.xz + x.y * vec2(0.73, -0.61);
  vec2 n = floor(p);
  vec2 f = fract(p);
  float md = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = vec2(
        wHash31(vec3(n + g, 1.7)),
        wHash31(vec3(n + g, 4.3))
      );
      vec2 r = g + o - f;
      md = min(md, dot(r, r));
    }
  }
  return sqrt(md);
}

// Flat coordinates on whichever side of the world the surface faces most, so the shells keep their shape on every face
vec2 wFaceCoords(vec3 p, vec3 n) {
  vec3 a = abs(n);
  return a.y > max(a.x, a.z) ? p.xz : (a.x > a.z ? p.zy : p.xy);
}

// And back again: a flat direction on that side as a direction in the world
vec3 wFaceDir(vec2 d, vec3 n) {
  vec3 a = abs(n);
  return a.y > max(a.x, a.z) ? vec3(d.x, 0.0, d.y) : (a.x > a.z ? vec3(0.0, d.y, d.x) : vec3(d, 0.0));
}

// Nearest shell: xy = way out from its middle, z = a random number that belongs to it
vec3 wShellCell(vec2 p) {
  vec2 n = floor(p);
  vec2 f = fract(p);
  vec3 best = vec3(0.0);
  float bestD = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = vec2(wHash31(vec3(n + g, 1.7)), wHash31(vec3(n + g, 4.3)));
      vec2 r = g + o * 0.8 + 0.1 - f;
      float d = dot(r, r);
      if (d < bestD) { bestD = d; best = vec3(-r, fract(o.x * 7.3 + o.y * 3.1)); }
    }
  }
  return best;
}
`;

export function createWashableMaterial(baseOptions, surface, sharedUniforms) {
  const mat = new THREE.MeshPhysicalMaterial({
    ...baseOptions,
    clearcoat: Math.max(baseOptions.clearcoat ?? 0.02, 0.01),
    clearcoatRoughness: baseOptions.clearcoatRoughness ?? 0.18
  });

  const localUniforms = {
    uWashMask: { value: surface.maskTexture },
    uWashTime: sharedUniforms.uTime,
    uDirtVision: sharedUniforms.uDirtVision,
    uCompleteFlash: { value: 0.0 },
    uDirtStyle: { value: surface.dirtStyle ?? 0 },
    uWaterlineY: { value: surface.waterlineY ?? 1.35 },
    uPorosity: { value: baseOptions.porosity ?? 0.2 }
  };

  mat.userData.washUniforms = localUniforms;
  surface.onMaskSwapped = (tex) => {
    localUniforms.uWashMask.value = tex;
  };
  surface.updateMaterialUniforms = () => {
    localUniforms.uCompleteFlash.value = surface.completionFlash;
  };

  mat.customProgramCacheKey = () => `washable_pbr_v4_${surface.dirtStyle}_${Math.round((baseOptions.porosity ?? 0.2) * 10)}`;

  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, localUniforms);

    // Vertex injection
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${WASH_PARS_VERT}`)
      .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>\n${WASH_BODY_VERT}`);

    // Fragment injection
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${WASH_PARS_FRAG}`)
      .replace(
        '#include <color_fragment>',
        /* glsl */ `
        #include <color_fragment>

        vec4 wMask = texture2D(uWashMask, vWashUv);
        float wSiltRaw  = wMask.r;
        float wCrustRaw = wMask.g;
        float wWet      = wMask.b;
        float wSoap     = wMask.a;

        float wSiltCover = 0.0;
        float wCrustCover = 0.0;
        float wDirtTotal = 0.0;
        float soapEdge = 0.0;
        float wCrustHeight = 0.0;
        vec3 wShellTilt = vec3(0.0);
        float wMicro = 0.5;

        if (wSiltRaw > 0.03 || wCrustRaw > 0.03 || wSoap > 0.03) {
          // Multi-scale world-space procedural grime detail (only computed where dirt/soap exists!)
          wMicro = wNoise3(vWashWorldPos * 14.0) * 0.65 + wNoise3(vWashWorldPos * 31.0) * 0.35;
          float wMacro = wNoise3(vWashWorldPos * 2.8 + vec3(3.1, 1.4, 5.7)) * 0.7 + wNoise3(vWashWorldPos * 6.2) * 0.3;
          float wStreaks = wNoise3(vec3(vWashWorldPos.x * 8.5, vWashWorldPos.y * 1.4, vWashWorldPos.z * 8.5));

          // Crisp organic peeled edge thresholds so jet slices razor-clean lines through thick grime
          wSiltCover  = smoothstep(0.10, 0.36, wSiltRaw  + (wMicro - 0.5) * 0.16);
          wCrustCover = smoothstep(0.12, 0.42, wCrustRaw + (wMicro - 0.5) * 0.18);
          wDirtTotal  = clamp(max(wSiltCover * 0.92, wCrustCover), 0.0, 1.0);

          // Clean base surface darkens realistically when wet (porous absorption)
          float cleanWetDarken = mix(1.0, 1.0 - uPorosity * 0.52, wWet * (1.0 - wDirtTotal * 0.6));
          diffuseColor.rgb *= cleanWetDarken;

          if (wSiltCover > 0.01) {
            vec3 siltColA = vec3(0.24, 0.21, 0.15);
            vec3 siltColB = vec3(0.15, 0.17, 0.11);
            if (uDirtStyle > 3.5) {
              // Boat trailer: realistic ramp mud, road dust, and dried salt spray (no algae!)
              siltColA = vec3(0.27, 0.23, 0.18);
              siltColB = vec3(0.36, 0.34, 0.30);
            } else if (uDirtStyle > 1.5 && uDirtStyle < 2.5) {
              siltColA = vec3(0.19, 0.16, 0.12);
              siltColB = vec3(0.12, 0.15, 0.13);
            }
            vec3 siltColor = mix(siltColA, siltColB, clamp(wMacro * 0.7 + wStreaks * 0.45, 0.0, 1.0));
            siltColor *= mix(1.0, 0.52, wWet);
            diffuseColor.rgb = mix(diffuseColor.rgb, siltColor, wSiltCover * 0.90);
          }

          float barnacleMask = 0.0;
          if (wCrustCover > 0.01) {
            // Little cone-shaped shells: ribbed sides, a worn pale rim and a small dark slit on top
            vec3 wShell = wShellCell(wFaceCoords(vWashWorldPos, vWashWorldNormal) * 19.0);
            float shellD = length(wShell.xy);
            float shellTurn = atan(wShell.y, wShell.x + 1e-5) + wShell.z * 40.0;
            float shellRibs = sin(shellTurn * 11.0);
            float shellR = mix(0.28, 0.50, wShell.z) * (1.0 + 0.02 * shellRibs + 0.09 * sin(shellTurn * 2.0));
            float shellRise = 1.0 - smoothstep(shellR * 0.30, shellR, shellD);
            float slitTurn = wShell.z * 17.0;
            vec2 slit = mat2(cos(slitTurn), sin(slitTurn), -sin(slitTurn), cos(slitTurn)) * wShell.xy * vec2(1.0, 2.1);
            float shellMouth = 1.0 - smoothstep(shellR * 0.20, shellR * 0.42, length(slit));
            float wBarnacleRing = 1.0 - smoothstep(shellR * 0.80, shellR, shellD);
            float shellGrows = (wShell.z - 0.62) * 0.55; // some spots stay bare, and big shells come first
            float nearWaterline = exp(-pow((vWashWorldPos.y - uWaterlineY) * 4.5, 2.0));
            vec3 algaeDeep = vec3(0.055, 0.135, 0.052);
            vec3 algaeMoss = vec3(0.125, 0.21, 0.075);
            vec3 barnacleShell = mix(vec3(0.20, 0.22, 0.16), vec3(0.56, 0.54, 0.46), shellRise) * (0.94 + 0.06 * shellRibs) * (1.0 - 0.72 * shellMouth);
            vec3 rustTint = vec3(0.32, 0.14, 0.06);

            vec3 crustColor = mix(algaeDeep, algaeMoss, wMicro);
            if (uDirtStyle > 5.5) {
              // Pavement & Swimming Pool: deep dark-green moss, pool scum, & black weather lichen (no barnacles!)
              vec3 darkLichen = vec3(0.08, 0.09, 0.08);
              crustColor = mix(vec3(0.06, 0.16, 0.05), darkLichen, smoothstep(0.45, 0.85, wMacro));
              barnacleMask = 0.0;
            } else if (uDirtStyle > 4.5) {
              // Houses & Statues: rain-streak soot, lush hillside moss, & pale stone lichen (no barnacles!)
              vec3 lichenCol = vec3(0.48, 0.50, 0.42);
              crustColor = mix(vec3(0.11, 0.16, 0.08), vec3(0.16, 0.15, 0.13), smoothstep(0.4, 0.8, wStreaks));
              crustColor = mix(crustColor, lichenCol, smoothstep(0.62, 0.88, wMacro) * 0.55);
              barnacleMask = 0.0;
            } else if (uDirtStyle > 3.5) {
              // Cars & Fire Truck: thick caked clay mud & dark exhaust soot (no barnacles!)
              crustColor = mix(vec3(0.24, 0.17, 0.11), vec3(0.09, 0.09, 0.09), smoothstep(0.45, 0.85, wStreaks));
              barnacleMask = 0.0;
            } else if (uDirtStyle > 0.5 && uDirtStyle < 1.5) {
              barnacleMask = smoothstep(0.45, 0.60, wMacro + nearWaterline * 0.30 + shellGrows) * wBarnacleRing;
              crustColor = mix(crustColor, rustTint, smoothstep(0.52, 0.82, wStreaks) * 0.65);
              crustColor = mix(crustColor, barnacleShell, barnacleMask * 0.95);
            } else if (uDirtStyle > 1.5 && uDirtStyle < 2.5) {
              barnacleMask = smoothstep(0.45, 0.60, wMacro + nearWaterline * 0.30 + shellGrows) * wBarnacleRing;
              vec3 verdigris = vec3(0.12, 0.29, 0.24);
              crustColor = mix(vec3(0.16, 0.14, 0.10), verdigris, smoothstep(0.42, 0.78, wMacro) * 0.65);
              crustColor = mix(crustColor, barnacleShell, barnacleMask * 0.85);
            } else {
              barnacleMask = smoothstep(0.45, 0.60, wMacro + nearWaterline * 0.30 + shellGrows) * wBarnacleRing;
              crustColor = mix(crustColor, barnacleShell, barnacleMask * (0.65 + 0.35 * nearWaterline));
              crustColor = mix(crustColor, rustTint, smoothstep(0.68, 0.92, wStreaks) * 0.35);
            }
            // The shells' slope is worked out directly, so their edges stay smooth up close
            wShellTilt = wFaceDir(wShell.xy / max(shellD, 0.02), vWashWorldNormal) *
              (barnacleMask * wCrustCover * 0.75 * smoothstep(shellR * 0.15, shellR * 0.45, shellD));
            crustColor *= mix(1.0, 0.58, wWet);
            diffuseColor.rgb = mix(diffuseColor.rgb, crustColor, wCrustCover * 0.96);
          }

          float soapBubbles = 0.5;
          if (wSoap > 0.03) {
            soapBubbles = wVoronoiFast(vWashWorldPos * 42.0 + vec3(0.0, uWashTime * 0.32, 0.0));
            soapEdge = smoothstep(0.08, 0.42, wSoap + (wMicro - 0.5) * 0.18);
            vec3 foamColor = mix(vec3(0.84, 0.93, 0.98), vec3(0.99, 1.0, 1.0), smoothstep(0.18, 0.55, soapBubbles));
            diffuseColor.rgb = mix(diffuseColor.rgb, foamColor, soapEdge * 0.88);
          }

          wCrustHeight = wSiltCover * 0.16 * wMicro + wCrustCover * (0.45 + 0.25 * wMicro) + soapEdge * 0.18 * (1.0 - soapBubbles);
        } else if (wWet > 0.01) {
          diffuseColor.rgb *= mix(1.0, 1.0 - uPorosity * 0.52, wWet);
        }
        `
      )
      .replace(
        '#include <roughnessmap_fragment>',
        /* glsl */ `
        #include <roughnessmap_fragment>
        // Dry dirt is chalky matte (0.93); soaked dirt becomes slimy (~0.42); clean wet hull becomes mirror slick (0.04)
        float dirtyRough = mix(0.93, 0.40, wWet);
        float cleanRough = mix(roughnessFactor, 0.045, wWet * 0.88);
        roughnessFactor = mix(cleanRough, dirtyRough, wDirtTotal);
        roughnessFactor = mix(roughnessFactor, 0.32, soapEdge * 0.8);
        `
      )
      .replace(
        '#include <metalnessmap_fragment>',
        /* glsl */ `
        #include <metalnessmap_fragment>
        metalnessFactor *= (1.0 - wDirtTotal * 0.95) * (1.0 - soapEdge * 0.85);
        `
      )
      .replace(
        '#include <normal_fragment_maps>',
        /* glsl */ `
        #include <normal_fragment_maps>
        // Real 3D tactile height relief on thick barnacles, mud ledges, & foam bubbles via screen-space derivatives
        if (wDirtTotal > 0.01 || soapEdge > 0.01) {
          vec3 dPosX = dFdx(vViewPosition);
          vec3 dPosY = dFdy(vViewPosition);
          float dHx = dFdx(wCrustHeight);
          float dHy = dFdy(wCrustHeight);
          vec3 r1 = cross(dPosY, normal);
          vec3 r2 = cross(normal, dPosX);
          float det = dot(dPosX, r1);
          if (abs(det) > 1e-6) {
            vec3 surfGrad = sign(det) * (dHx * r1 + dHy * r2);
            normal = normalize(abs(det) * normal - surfGrad * 0.065);
          }
          vec3 shellLean = (viewMatrix * vec4(wShellTilt, 0.0)).xyz;
          normal = normalize(normal + shellLean - normal * dot(normal, shellLean));
        }
        `
      )
      .replace(
        '#include <clearcoat_normal_fragment_maps>',
        /* glsl */ `
        #include <clearcoat_normal_fragment_maps>
        // Animated flowing water rivulets & shimmering film ripples streaming down wet cleaned surfaces!
        if (wWet > 0.06) {
          vec3 rivPos = vec3(vWashWorldPos.x * 16.0, vWashWorldPos.y * 4.5 + uWashTime * 1.65, vWashWorldPos.z * 16.0);
          float riv = wNoise3(rivPos) * 0.65 + wNoise3(rivPos * 2.4 + vec3(0.0, uWashTime * 1.2, 0.0)) * 0.35;
          float rivStrength = smoothstep(0.08, 0.75, wWet) * (1.0 - wDirtTotal * 0.75);
          vec3 dPx = dFdx(vViewPosition);
          vec3 dPy = dFdy(vViewPosition);
          float dRx = dFdx(riv);
          float dRy = dFdy(riv);
          vec3 cr1 = cross(dPy, clearcoatNormal);
          vec3 cr2 = cross(clearcoatNormal, dPx);
          float cdet = dot(dPx, cr1);
          if (abs(cdet) > 1e-6) {
            vec3 cGrad = sign(cdet) * (dRx * cr1 + dRy * cr2);
            clearcoatNormal = normalize(abs(cdet) * clearcoatNormal - cGrad * 0.042 * rivStrength);
          }
        }
        `
      )
      .replace(
        '#include <lights_physical_fragment>',
        /* glsl */ `
        #include <lights_physical_fragment>
        #ifdef USE_CLEARCOAT
          float wetClearcoat = smoothstep(0.05, 0.55, wWet) * (1.0 - wDirtTotal * 0.72) * (1.0 - soapEdge * 0.75);
          material.clearcoat = clamp(max(material.clearcoat * (1.0 - wDirtTotal), wetClearcoat), 0.0, 1.0);
          material.clearcoatRoughness = mix(material.clearcoatRoughness, 0.032, wetClearcoat);
        #endif
        `
      )
      .replace(
        '#include <emissivemap_fragment>',
        /* glsl */ `
        #include <emissivemap_fragment>
        // Dirt Vision scan pulse (Tab key): highlights remaining unwashed grime in luminous amber-cyan
        if (uDirtVision > 0.01 && wDirtTotal > 0.08) {
          float scanWave = 0.5 + 0.5 * sin(vWashWorldPos.y * 8.0 - uWashTime * 7.0);
          vec3 visionCol = mix(vec3(0.05, 0.78, 0.98), vec3(1.0, 0.72, 0.15), wCrustCover);
          totalEmissiveRadiance += visionCol * uDirtVision * wDirtTotal * (0.45 + 0.55 * scanWave);
        }
        // Satisfying crystalline shimmer flash when a part hits 100% clean!
        if (uCompleteFlash > 0.01) {
          float band = exp(-pow((vWashWorldPos.y + vWashWorldPos.x * 0.35 - (1.0 - uCompleteFlash) * 4.5) * 3.5, 2.0));
          totalEmissiveRadiance += vec3(0.45, 0.88, 1.0) * uCompleteFlash * (0.35 + 1.2 * band);
        }
        `
      );
  };

  return mat;
}
