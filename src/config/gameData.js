export const WASHERS = [
  {
    id: 'harborcraft_1800',
    name: 'HarborCraft 1800',
    psi: 1800,
    gpm: 1.8,
    price: 0,
    powerMult: 1.0,
    range: 6.4,
    recoil: 0.45,
    bodyColor: '#d97706',
    tagline: 'Reliable dockside electric rig. Great for soft harbor silt and fresh slime.',
    unlocksNozzles: ['40', '25']
  },
  {
    id: 'hydromax_2800',
    name: 'HydroMax 2800',
    psi: 2800,
    gpm: 2.8,
    price: 280,
    powerMult: 1.65,
    range: 7.4,
    recoil: 0.72,
    bodyColor: '#0284c7',
    tagline: 'Gas-powered marine pump. Slices straight through thick green waterline algae.',
    unlocksNozzles: ['40', '25', '15']
  },
  {
    id: 'aquaforce_3800',
    name: 'AquaForce 3800 Pro',
    psi: 3800,
    gpm: 3.8,
    price: 620,
    powerMult: 2.55,
    range: 8.6,
    recoil: 1.0,
    bodyColor: '#dc2626',
    tagline: 'Commercial boatyard triplex pump. Blasts calcified barnacles & oxidized scale.',
    unlocksNozzles: ['40', '25', '15', '0']
  },
  {
    id: 'poseidon_5200',
    name: 'Poseidon 5200 Industrial',
    psi: 5200,
    gpm: 5.2,
    price: 1250,
    powerMult: 3.9,
    range: 10.2,
    recoil: 1.35,
    bodyColor: '#0f766e',
    tagline: 'Twin-piston shipyard hydro-blaster. Strips decades of Atlantic crust effortlessly.',
    unlocksNozzles: ['40', '25', '15', '0']
  }
];

export const UPGRADES = [
  {
    id: 'foam_cannon',
    name: 'Marine Bio-Foam Cannon',
    price: 190,
    category: 'nozzle',
    unlocksNozzle: 'soap',
    description: 'Coats hulls in clinging marine bio-suds that soften tough algae & barnacle crust by 3x.'
  },
  {
    id: 'turbo_nozzle',
    name: 'Rotary Turbo Nozzle',
    price: 240,
    category: 'nozzle',
    unlocksNozzle: 'turbo',
    description: 'Spins a 0° pinpoint jet in a 28 Hz spiral cone — devastating power over a wide swath.'
  },
  {
    id: 'extension_lance',
    name: 'High-Flow Carbon Lance',
    price: 320,
    category: 'stat',
    rangeBonus: 2.2,
    powerBonus: 0.22,
    description: '+40% spray reach with tighter laminar flow, less pressure dropoff, and +22% cutting force.'
  }
];

export const NOZZLES = {
  '40': {
    id: '40',
    key: '1',
    label: '40°',
    name: '40° White Wide',
    color: '#f1f5f9',
    accent: '#94a3b8',
    fanHalfAngle: 0.34,
    fanThickness: 0.045,
    pressureFocus: 0.45,
    softCut: 1.0,
    hardCut: 0.30,
    isTurbo: false,
    isSoap: false,
    mistAmount: 1.2,
    pitchHz: 1100,
    desc: 'Broad gentle fan — fast rinsing, light mud, and clearing soap suds.'
  },
  '25': {
    id: '25',
    key: '2',
    label: '25°',
    name: '25° Green General',
    color: '#22c55e',
    accent: '#15803d',
    fanHalfAngle: 0.21,
    fanThickness: 0.036,
    pressureFocus: 0.92,
    softCut: 1.35,
    hardCut: 0.78,
    isTurbo: false,
    isSoap: false,
    mistAmount: 1.0,
    pitchHz: 1550,
    desc: 'Balanced flat fan — cleans hull slime and starter waterline barnacles.'
  },
  '15': {
    id: '15',
    key: '3',
    label: '15°',
    name: '15° Yellow Chisel',
    color: '#facc15',
    accent: '#ca8a04',
    fanHalfAngle: 0.125,
    fanThickness: 0.028,
    pressureFocus: 1.65,
    softCut: 1.85,
    hardCut: 1.15,
    isTurbo: false,
    isSoap: false,
    mistAmount: 0.85,
    pitchHz: 2150,
    desc: 'Razor-crisp chisel blade — cuts waterline algae and marine grime cleanly.'
  },
  '0': {
    id: '0',
    key: '4',
    label: '0°',
    name: '0° Red Pinpoint',
    color: '#ef4444',
    accent: '#b91c1c',
    fanHalfAngle: 0.032,
    fanThickness: 0.032,
    pressureFocus: 3.1,
    softCut: 2.6,
    hardCut: 2.45,
    isTurbo: false,
    isSoap: false,
    mistAmount: 0.65,
    pitchHz: 3100,
    desc: 'Laser-focused jet — obliterates calcified barnacles and baked-on rust.'
  },
  'turbo': {
    id: 'turbo',
    key: '5',
    label: 'TURBO',
    name: 'Rotary Turbo',
    color: '#38bdf8',
    accent: '#0369a1',
    fanHalfAngle: 0.16,
    fanThickness: 0.042,
    pressureFocus: 2.25,
    softCut: 2.1,
    hardCut: 1.9,
    isTurbo: true,
    isSoap: false,
    mistAmount: 1.35,
    pitchHz: 2500,
    desc: 'Oscillating 0° spiral jet — carves heavy barnacle bands fast.'
  },
  'soap': {
    id: 'soap',
    key: '6',
    label: 'FOAM',
    name: 'Marine Bio-Foam',
    color: '#a78bfa',
    accent: '#6d28d9',
    fanHalfAngle: 0.28,
    fanThickness: 0.12,
    pressureFocus: 0.22,
    softCut: 0.35,
    hardCut: 0.05,
    isTurbo: false,
    isSoap: true,
    mistAmount: 1.5,
    pitchHz: 780,
    desc: 'Thick clinging suds — pre-soak crusty algae to cut resistance by 3x.'
  }
};

export const NOZZLE_ORDER = ['40', '25', '15', '0', 'turbo', 'soap'];

export const JOBS = [
  {
    id: 'center_console_boat',
    title: 'Center Console Fishing Boat',
    subtitle: 'Haul-Out on Boat Trailer · Coastal Bay Slime',
    payout: 320,
    difficulty: 'Starter',
    recommendedPsi: 1800,
    dirtStyle: 0,
    hardness: 0.68,
    waterlineY: 1.25,
    modelUrl: './assets/models/boats/center_console_boat.glb',
    targetLength: 6.4,
    useTrailer: true,
    trailerScaleLength: 6.6,
    boatLiftY: 0.56,
    materialType: 'fiberglass',
    porosity: 0.14,
    siltBase: 0.94,
    crustBase: 0.85,
    cameraStart: { pos: [3.65, 2.05, 3.85], target: [0, 1.35, 0] },
    description: 'Just winched up the concrete boat ramp after a long season in the bay. Thick green algae clings to the deep-V gelcoat hull alongside mud-caked trailer bunks.'
  },
  {
    id: 'classic_runabout',
    title: 'Classic Mahogany Runabout',
    subtitle: 'Vintage Varnished Speedboat · Lake & Harbor Grime',
    payout: 480,
    difficulty: 'Standard',
    recommendedPsi: 2400,
    dirtStyle: 0,
    hardness: 1.2,
    waterlineY: 1.05,
    modelUrl: './assets/models/boats/classic_runabout.glb',
    targetLength: 5.9,
    useTrailer: true,
    trailerScaleLength: 6.2,
    boatLiftY: 0.58,
    materialType: 'wood',
    porosity: 0.36,
    siltBase: 0.94,
    crustBase: 0.88,
    cameraStart: { pos: [4.4, 2.0, 4.6], target: [0, 1.25, 0] },
    description: 'A vintage mahogany speedboat pulled from storage. Strip away thick harbor silt and mossy waterline scale to restore the gleaming varnished deck and chrome trim.'
  },
  {
    id: 'ocean_buoy',
    title: 'Channel Marker Buoy #14',
    subtitle: 'Coast Guard Steel Navigation Buoy · Heavy Kelp Crust',
    payout: 620,
    difficulty: 'Moderate',
    recommendedPsi: 2800,
    dirtStyle: 1,
    hardness: 1.48,
    waterlineY: 1.2,
    modelUrl: './assets/models/ocean_buoy/ocean_buoy_1k.gltf',
    targetHeight: 3.1,
    useTrailer: false,
    cradleSize: [2.0, 0.34, 2.0],
    materialType: 'metal',
    porosity: 0.32,
    siltBase: 0.95,
    crustBase: 1.0,
    cameraStart: { pos: [3.8, 2.1, 4.0], target: [0, 1.5, 0] },
    description: 'Hauled onto the slipway for repainting. Encrusted in stubborn Atlantic kelp slime, thick calcified salt rings, and oxidized marine scale.'
  },
  {
    id: 'fishing_trawler',
    title: 'North Sea Fishing Trawler',
    subtitle: 'Weathered Steel-Hull Work Boat · Barnacle Armor',
    payout: 980,
    difficulty: 'Heavy',
    recommendedPsi: 3800,
    dirtStyle: 3,
    hardness: 1.85,
    waterlineY: 1.65,
    modelUrl: './assets/models/boats/fishing_trawler.glb',
    targetLength: 7.8,
    useTrailer: false,
    cradleSize: [2.8, 0.45, 5.4],
    materialType: 'metal',
    porosity: 0.28,
    siltBase: 0.96,
    crustBase: 0.98,
    cameraStart: { pos: [5.6, 2.65, 5.8], target: [0, 1.95, 0] },
    description: 'A hardworking blue-hulled coastal trawler hauled onto oak keel blocks. Heavy barnacle waterline crust, diesel exhaust streaks, and salt-caked wheelhouse.'
  },
  {
    id: 'harbor_cannon',
    title: 'Dredged Naval Cannon',
    subtitle: 'Recovered Harbor Iron & Oak Carriage · Seabed Silt',
    payout: 1180,
    difficulty: 'Heavy',
    recommendedPsi: 3800,
    dirtStyle: 2,
    hardness: 2.05,
    waterlineY: 0.95,
    modelUrl: './assets/models/cannon_01/cannon_01_1k.gltf',
    targetHeight: 1.9,
    useTrailer: false,
    cradleSize: [2.4, 0.26, 3.2],
    materialType: 'metal',
    porosity: 0.52,
    siltBase: 0.98,
    crustBase: 0.96,
    cameraStart: { pos: [3.6, 1.85, 3.8], target: [0, 0.98, 0] },
    description: 'Dredged up from the old pier channel. Deep seabed silt, fossilized shell grit, and dark estuarine verdigris caked across cast iron and oak.'
  },
  {
    id: 'sport_fishing_yacht',
    title: 'Offshore Sport Fishing Yacht',
    subtitle: 'Tuna-Tower Deep-Sea Cruiser · Full Shipyard Overhaul',
    payout: 1750,
    difficulty: 'Master',
    recommendedPsi: 5200,
    dirtStyle: 3,
    hardness: 2.35,
    waterlineY: 1.55,
    modelUrl: './assets/models/boats/sport_fishing_yacht.glb',
    targetLength: 8.8,
    useTrailer: false,
    cradleSize: [3.2, 0.52, 6.2],
    materialType: 'fiberglass',
    porosity: 0.14,
    siltBase: 0.97,
    crustBase: 1.0,
    cameraStart: { pos: [6.4, 3.0, 6.6], target: [0, 2.35, 0] },
    description: 'Flagship offshore sport fisher with a towering tuna lookout. Blast through stubborn Atlantic waterline armor and grime from keel to upper tower.'
  }
];

const SAVE_KEY = 'hydroblast_marine_save_v2';

export function loadProgress() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        money: typeof parsed.money === 'number' ? parsed.money : 0,
        ownedWashers: Array.isArray(parsed.ownedWashers) && parsed.ownedWashers.length ? parsed.ownedWashers : ['harborcraft_1800'],
        activeWasherId: parsed.activeWasherId || 'harborcraft_1800',
        ownedUpgrades: Array.isArray(parsed.ownedUpgrades) ? parsed.ownedUpgrades : [],
        completedJobs: Array.isArray(parsed.completedJobs) ? parsed.completedJobs : [],
        totalEarned: typeof parsed.totalEarned === 'number' ? parsed.totalEarned : 0
      };
    }
  } catch (_) {}
  return {
    money: 0,
    ownedWashers: ['harborcraft_1800'],
    activeWasherId: 'harborcraft_1800',
    ownedUpgrades: [],
    completedJobs: [],
    totalEarned: 0
  };
}

export function saveProgress(state) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch (_) {}
}
