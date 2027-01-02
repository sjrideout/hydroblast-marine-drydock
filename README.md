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
- **FPS Profiler & Time-Scale Mode (`src/engine/DebugHUD.js`)**: Live FPS, 1% low, frame-time sparkline, draw calls, triangles, active water droplets/mist counts, plus `0×` freeze-frame, `0.1×` bullet-time slow-mo, and up to `5×` fast-forward simulation speed while keeping camera motion realtime. It is off for players: open the game with `?debug`, or tap the washer name in the ☰ menu seven times, to turn it on or off. While it is on, `P` hides the panel and `[` `]` `\` change the speed.
- **Progression & Upgrades**: Seventeen jobs in order of difficulty, starting with a life ring that takes about 30 seconds. Earn money to unlock stronger washers (1,800 → 5,200 PSI), narrow chisel & pinpoint nozzles (`40°`, `25°`, `15°`, `0°`), Rotary Turbo Nozzle, Marine Bio-Foam Cannon, and High-Flow Carbon Lance.
- **iPhone Web App Ready**: Full touch controls (1-finger aim & wash, 2-finger orbit & pinch zoom, four ways to move around), safe-area insets, and iOS PWA manifest/icons.

## Controls

- **Desktop**: `Left-Click` Spray · `Right-Drag` / `Q E` Look · `WASD` Walk · `Space` / `C` Up / Crouch · `1–6` Nozzles · `R` Rotate Fan · `Tab` Scan Dirt · `B` Shop · `J` Jobs · `F` FPS Pointer Lock
- **iPhone / Touch**: drag on the job to wash just above your finger · the **Move** button above your left thumb switches between four ways to get around, and the choice is remembered:
  - **Circle** (the default): you always face the job. The arrows go around it, closer and back, and `↑` `↓` go higher and lower. Dragging beside the job also goes around it. Spray held near the edge of the screen pulls the view along. From high up, `▲` leans in over the deck.
  - **Map**: tap or drag on a small map of the job to go there. Two fingers turn your head.
  - **Stick**: the left thumb walks, the right thumb looks around, and holding Spray while dragging aims. You slide along the job instead of walking into it.
  - **Arrows**: the first version, an arrow pad that walks and a Spray / Look switch.
  - In Circle and Map, double tap a spot to stand right in front of it, and again to back out.

The ways to move live in `src/engine/TouchMoves.js`. Circle and Map keep the camera on an outline drawn around each job's shape, so a new job needs no setup.

A new player starts on the life ring, which can be washed from one spot, and goes straight from the last bit of dirt to Before / After. The tips for spraying and Scan show there, and the one for View waits for the boat after it. To start over, clear the site's saved data. Players with a saved game open on the boat, and the life ring is in their job list. Spraying from too far shows a "Step closer" button that walks you into range.

## CC0 Assets

Apart from the boats made for this game, all 3D models, HDRI sky lighting, and concrete PBR textures are public-domain **CC0 1.0**:
- Coastal Pier HDRI (`bell_park_pier`), Concrete PBR (`anti_slip_concrete`), Ocean Buoy, Naval Cannon, and Lifebuoy via [Poly Haven](https://polyhaven.com/)
- Fishing Trawler, Sport Fishing Yacht, Boat Trailer, and Harbor Mooring Bollard via [Mint.gg CC0 3D Library](https://github.com/mintdotgg/free-3d-models)

The fishing boat ("Reel Clean"), the racing powerboat ("Yellow Jacket"), the mahogany runabout ("Old Flame"), the jet ski ("Skippy") and the trailers and cart they sit on were made for this game. Their shape and paint come from the scripts in `tools/boat`, where each boat has one file for its shape and one for its colors. To build one again you need [Blender](https://www.blender.org/) 5: `tools/boat/build.sh <scratch folder> powerboat`.

## Local Development

```bash
npm install
npm run dev
```

## Checking the difficulty

With the recommended rig every job should take about 2 to 5 minutes, and much longer with a weaker one. The life ring is the exception, at about 30 seconds. `tools/clean-times.mjs` measures this with a stand-in player that walks and aims at human speed, on a clock that runs faster than real time:

```bash
npm install --no-save playwright && npx playwright install chromium
node tools/clean-times.mjs '[{"job":"jet_ski","washer":"harborcraft_1800","nozzle":"25"}]'
```

`sec` is how long the job took. The numbers to tune are `hardness`, `grime` and `barnacles` on each job in `src/config/gameData.js`.
