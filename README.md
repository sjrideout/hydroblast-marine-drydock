# HydroBlast — Marine Dry-Dock Power Washing

A hyperrealistic Three.js WebGL2 power-washing simulator built for desktop browsers and iPhone Web App (Add to Home Screen PWA).

## Highlights

- **GPU Fluid-Film & Multi-Layer Dirt Erosion (`src/engine/DirtSimulation.js`)**: World-space UV-projected ping-pong `WebGLRenderTarget` simulation tracking soft harbor silt, calcified waterline marine algae/barnacles (strictly below the waterline — road mud only on trailers!), gravity-advected surface wetness, and clinging marine bio-foam soap suds.
- **PBR Clearcoat Wetness & Relief Shaders (`src/engine/WashableMaterial.js`)**: Injects dynamic wet darkening, `clearcoat = 1.0` glossy sheen, animated flowing water rivulet normals, 3D screen-space dirt/barnacle height relief, and pulsing Dirt Vision highlights onto real PBR materials.
- **Multi-Layer Volumetric Water & Splash Physics (`src/engine/WaterSystem.js`)**:
  - Dual-plane volumetric pressurized fan jet with high-speed scrolled filaments & Mie sunlight forward-scattering
  - 3,200 Newtonian ballistic splash droplets + sheared algae/mud flecks with normal-reflected ricochet vectors
  - Volumetric backlit aerosol mist drifting in the coastal breeze
  - Real-time concrete slipway puddle accumulation & expanding water ripples
- **FPS Profiler & Time-Scale Mode (`src/engine/DebugHUD.js`)**: Live FPS, 1% low, frame-time sparkline, draw calls, triangles, active water droplets/mist counts, plus `0×` freeze-frame, `0.1×` bullet-time slow-mo, and up to `5×` fast-forward simulation speed while keeping camera motion realtime.
- **Progression & Upgrades**: Earn money from 6 marine dry-dock contracts to unlock stronger washers (1,800 → 5,200 PSI), narrow chisel & pinpoint nozzles (`40°`, `25°`, `15°`, `0°`), Rotary Turbo Nozzle, Marine Bio-Foam Cannon, and High-Flow Carbon Lance.
- **iPhone Web App Ready**: Full touch controls (1-finger aim & wash, 2-finger orbit & pinch zoom, virtual D-pad & Up/Low controls), safe-area insets, and iOS PWA manifest/icons.

## Controls

- **Desktop**: `Left-Click` Spray · `Right-Drag` / `Q E` Look · `WASD` Walk · `Space` / `C` Up / Crouch · `1–6` Nozzles · `R` Rotate Fan · `Tab` Scan Dirt · `B` Shop · `J` Jobs · `[` `]` Slow-Mo / Fast-Forward · `P` Debug Panel · `F` FPS Pointer Lock
- **iPhone / Touch**: 1-finger drag directly washes under your finger · 2-finger drag orbits & pinch zooms · Tap **💦 Spray / 👁 Look** to switch 1-finger mode · Use on-screen D-pad & `↑ Up` / `↓ Low` to walk around the hull.

## CC0 Assets

All 3D models, HDRI sky lighting, and concrete PBR textures are public-domain **CC0 1.0**:
- Coastal Pier HDRI (`bell_park_pier`), Concrete PBR (`anti_slip_concrete`), Ocean Buoy, Naval Cannon, and Lifebuoy via [Poly Haven](https://polyhaven.com/)
- Center Console Fishing Boat, Classic Wooden Runabout, Fishing Trawler, Sport Fishing Yacht, Boat Trailer, and Harbor Mooring Bollard via [Mint.gg CC0 3D Library](https://github.com/mintdotgg/free-3d-models)

## Local Development

```bash
npm install
npm run dev
```
