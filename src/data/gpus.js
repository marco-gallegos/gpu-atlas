/**
 * GPU Atlas dataset — NVIDIA GeForce GTX / RTX and Quadro / NVIDIA RTX workstation cards.
 *
 * Sources (researched November 2026):
 *  - NVIDIA official product pages & specification sheets
 *  - Wikipedia "GeForce XXX series" specification tables (cross-checked against NVIDIA spec sheets)
 *  - Wikipedia "Quadro" specification tables
 *  - TechPowerUp GPU database (relative performance cross-check)
 *  - NVIDIA CUDA GPUs table, CUDA release notes and driver documentation
 *
 * Driver facts are a dated snapshot (2026-11-27). `driverSourceIds` resolves against
 * `driverSources.js`, which carries the URL, publisher date, source type and confidence
 * for every branch, lifecycle date and version used below.
 *
 * `gaming` = curated relative raster performance index at 1440p Ultra (RTX 4090 = 100).
 * `ai`     = curated relative AI/ML throughput index (RTX 5090 = 100), weighted by
 *            tensor generation, supported precisions (FP16/BF16/FP8/FP4) and VRAM capacity.
 * Both indices are comparative guides, not measured FPS in a specific title.
 */

import { sourceById } from './driverSources.js'

export const OFFICIAL = {
  gtx400: 'https://www.nvidia.com/en-us/geforce/products/400-series/',
  gtx500: 'https://www.nvidia.com/en-us/geforce/products/500-series/',
  gtx600: 'https://www.nvidia.com/en-us/geforce/products/600-series/',
  gtx700: 'https://www.nvidia.com/en-us/geforce/products/700-series/',
  gtx900: 'https://www.nvidia.com/en-us/geforce/products/900-series/',
  gtx10: 'https://www.nvidia.com/en-us/geforce/10-series/',
  gtx16: 'https://www.nvidia.com/en-us/geforce/16-series/',
  rtx20: 'https://www.nvidia.com/en-us/geforce/20-series/',
  rtx30: 'https://www.nvidia.com/en-us/geforce/30-series/',
  rtx40: 'https://www.nvidia.com/en-us/geforce/40-series/',
  rtx50: 'https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/',
  quadro: 'https://www.nvidia.com/en-us/workstations/quadro/',
  quadroRtx: 'https://www.nvidia.com/en-us/workstations/quadro-rtx/',
  rtxA: 'https://www.nvidia.com/en-us/workstations/',
  rtxAda: 'https://www.nvidia.com/en-us/workstations/',
  titan: 'https://www.nvidia.com/en-us/geforce/graphics-cards/titan/',
}

export const WIKI = {
  fermi: 'https://en.wikipedia.org/wiki/Fermi_(microarchitecture)',
  kepler: 'https://en.wikipedia.org/wiki/Kepler_(microarchitecture)',
  maxwell: 'https://en.wikipedia.org/wiki/Maxwell_(microarchitecture)',
  pascal: 'https://en.wikipedia.org/wiki/Pascal_(microarchitecture)',
  tesla: 'https://en.wikipedia.org/wiki/Tesla_(microarchitecture)',
  volta: 'https://en.wikipedia.org/wiki/Volta_(microarchitecture)',
  turing: 'https://en.wikipedia.org/wiki/Turing_(microarchitecture)',
  ampere: 'https://en.wikipedia.org/wiki/Ampere_(microarchitecture)',
  ada: 'https://en.wikipedia.org/wiki/Ada_Lovelace_(microarchitecture)',
  blackwell: 'https://en.wikipedia.org/wiki/Blackwell_(microarchitecture)',
  gtx400: 'https://en.wikipedia.org/wiki/GeForce_400_series',
  gtx500: 'https://en.wikipedia.org/wiki/GeForce_500_series',
  gtx600: 'https://en.wikipedia.org/wiki/GeForce_600_series',
  gtx700: 'https://en.wikipedia.org/wiki/GeForce_700_series',
  gtx900: 'https://en.wikipedia.org/wiki/GeForce_900_series',
  gtx10: 'https://en.wikipedia.org/wiki/GeForce_10_series',
  gtx16: 'https://en.wikipedia.org/wiki/GeForce_GTX_16_series',
  rtx20: 'https://en.wikipedia.org/wiki/GeForce_RTX_20_series',
  rtx30: 'https://en.wikipedia.org/wiki/GeForce_RTX_30_series',
  rtx40: 'https://en.wikipedia.org/wiki/GeForce_RTX_40_series',
  rtx50: 'https://en.wikipedia.org/wiki/GeForce_RTX_50_series',
  quadro: 'https://en.wikipedia.org/wiki/Quadro',
}

export const DRIVER_LINKS = {
  gameReady: 'https://www.nvidia.com/en-us/geforce/drivers/',
  studio: 'https://www.nvidia.com/en-us/studio/download/',
  enterprise: 'https://www.nvidia.com/Download/index.aspx?lang=en-us',
  legacy: 'https://www.nvidia.com/Download/Find.aspx?lang=en-us',
  cudaGpus: 'https://developer.nvidia.com/cuda-gpus',
  cudaToolkit: 'https://developer.nvidia.com/cuda-downloads',
  cudaReleaseNotes: 'https://docs.nvidia.com/cuda/cuda-toolkit-release-notes/index.html',
  pytorch: 'https://pytorch.org/get-started/locally/',
  tensorflow: 'https://www.tensorflow.org/install/gpu',
  dlss: 'https://www.nvidia.com/en-us/geforce/technologies/dlss/',
  rt: 'https://www.nvidia.com/en-us/geforce/technologies/rtx/',
  nvlink: 'https://www.nvidia.com/en-us/workstations/nvlink/',
}

const base = {
  family: 'GTX',
  segment: 'Consumer',
  generation: '',
  arch: '',
  archKey: '',
  released: '',
  price: null,
  cuda: null,
  tmu: null,
  rop: null,
  rt: 0,
  tensor: 0,
  tensorGen: '—',
  boost: null,
  vram: null,
  memType: 'GDDR5',
  bandwidth: null,
  bus: null,
  tdp: null,
  process: null,
  pcie: 'PCIe 3.0 x16',
  fp32: null,
  fp16: null,
  fp64: null,
  tensorTF: null,
  cc: '',
  dx: '12 (11_0)',
  gl: '4.6',
  vk: '1.2',
  cl: '1.2',
  dlss: 'No',
  dlssNote: 'No DLSS support',
  rayTracing: false,
  nvlink: false,
  ecc: false,
  driverBranch: '',
  driverLabel: '',
  driverShort: '',
  driverVersion: '',
  driverDate: '',
  driverStatus: 'legacy',
  driverSourceIds: [],
  driverSourceTypes: [],
  driverConfidence: 'high',
  linuxDriverNote: '',
  use: [],
  gaming: 0,
  ai: 0,
  note: '',
}

/**
 * Resolve the final/current driver mapping for a card from its architecture and
 * segment. This is deliberately centralised: old per-card values drifted out of
 * sync with NVIDIA's published cutovers, so the record fields are derived here.
 */
function driverFor(gpu) {
  const workstation = gpu.segment === 'Workstation'

  if (gpu.arch === 'Tesla') {
    return {
      driverBranch: 'R340',
      driverLabel: 'Tesla legacy — discontinued (final 340.108)',
      driverShort: 'R340',
      driverVersion: '340.108',
      driverDate: '—',
      driverStatus: 'discontinued',
      driverSourceIds: ['legacyLinux3142'],
      driverConfidence: 'high',
      driverUrl: DRIVER_LINKS.legacy,
    }
  }

  if (gpu.arch === 'Fermi') {
    return {
      driverBranch: 'R390',
      driverLabel: workstation ? 'Fermi Quadro — discontinued (392.68)' : 'Fermi GeForce — discontinued (391.35)',
      driverShort: 'R390',
      driverVersion: workstation ? '392.68' : '391.35',
      driverDate: workstation ? '2021-10-26' : '2018-03-27',
      driverStatus: 'discontinued',
      driverSourceIds: workstation
        ? ['enterpriseHistory', 'legacyFermi']
        : ['driverLookupApi', 'legacyFermi', 'dcArchMatrix'],
      driverConfidence: 'high',
      driverUrl: DRIVER_LINKS.legacy,
    }
  }

  if (gpu.arch === 'Kepler') {
    return {
      driverBranch: 'R470',
      driverLabel: 'Kepler legacy — security updates ended 2024-09 (475.14)',
      driverShort: 'R470',
      driverVersion: '475.14',
      driverDate: '2024-07-09',
      driverStatus: 'discontinued',
      driverSourceIds: ['enterpriseHistory', 'legacyKeplerDesktop', 'driverLookupApi'],
      driverConfidence: 'high',
      driverUrl: DRIVER_LINKS.legacy,
    }
  }

  if (['Maxwell', 'Pascal', 'Volta'].includes(gpu.arch)) {
    return {
      driverBranch: workstation ? 'R580 RTX Enterprise' : 'R580',
      driverLabel: workstation
        ? 'Last RTX Enterprise branch for Maxwell/Pascal/Volta (582.99)'
        : 'Last feature GRD for Maxwell/Pascal/Volta; security-only to 2028-10 (581.80)',
      driverShort: workstation ? 'R580 Ent' : 'R580',
      driverVersion: workstation ? '582.99' : '581.80',
      driverDate: workstation ? '2026-10-21' : '2025-11-04',
      driverStatus: 'legacy',
      driverSourceIds: workstation
        ? ['enterpriseHistory', 'legacyQuadroMpv', 'legacyMaxwellPascalVolta', 'legacyLinux3142', 'nvLinux580Readme', 'ubuntuPkg580']
        : ['legacyMaxwellPascalVolta', 'driver58180', 'legacyLinux3142'],
      driverConfidence: 'high',
      driverUrl: workstation ? DRIVER_LINKS.enterprise : DRIVER_LINKS.legacy,
      linuxDriverNote: workstation
        ? 'Ubuntu / Linux: stay on the 580 legacy branch (nvidia-driver-580). Newer 590/595/610/615/620 branches do not support Pascal Quadro cards such as the P620.'
        : 'Ubuntu / Linux: 580.* is the last Maxwell/Pascal/Volta driver series; use nvidia-driver-580.',
    }
  }

  if (workstation) {
    return {
      driverBranch: 'R620 RTX Enterprise',
      driverLabel: 'Current RTX Enterprise driver (621.40)',
      driverShort: 'R620 Ent',
      driverVersion: '621.40',
      driverDate: '2026-11-24',
      driverStatus: 'enterprise',
      driverSourceIds: ['enterpriseHistory', 'driverDefinitions'],
      driverConfidence: 'high',
      driverUrl: DRIVER_LINKS.enterprise,
    }
  }

  return {
    driverBranch: 'Current GRD / Studio (R621)',
    driverLabel: 'Current GRD 621.40 WHQL / Studio 621.x',
    driverShort: 'GRD 621.40',
    driverVersion: '621.40 WHQL',
    driverDate: '2026-11-23',
    driverStatus: 'current',
    driverSourceIds: ['grd62140', 'driverDefinitions'],
    driverConfidence: 'high',
    driverUrl: DRIVER_LINKS.gameReady,
  }
}

export function gpuDriverSources(gpu) {
  return (gpu.driverSourceIds || [])
    .map((id) => sourceById[id])
    .filter(Boolean)
}

function g(o) {
  const d = { ...base, ...o }
  d.id = d.id || d.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  Object.assign(d, driverFor(d))
  d.driverSourceTypes = [...new Set(d.driverSourceIds.map((id) => sourceById[id]?.type).filter(Boolean))]
  if (!d.links) d.links = {}
  if (d.wikiSeries) d.links.spec = d.links.spec || WIKI[d.wikiSeries]
  if (d.officialKey) d.links.official = d.links.official || OFFICIAL[d.officialKey]
  d.links.arch = d.links.arch || WIKI[d.archKey]
  d.links.driver = d.links.driver || d.driverUrl
  return d
}

const pcie2 = 'PCIe 2.0 x16'
const pcie3 = 'PCIe 3.0 x16'
const pcie4 = 'PCIe 4.0 x16'
const pcie5 = 'PCIe 5.0 x16'

/* ─────────────────────────────── GTX / Titan (consumer) ─────────────────────────────── */

const gtx = [
  g({ name: 'GeForce GTX 480', family: 'GTX', generation: '400', arch: 'Fermi', archKey: 'fermi', released: '2010-03-26', price: 499,
    cuda: 480, tmu: 60, rop: 48, boost: 1401, vram: 1.5, memType: 'GDDR5', bandwidth: 177.4, bus: 384, tdp: 250, process: 40, pcie: pcie2,
    fp32: 1.345, fp64: 0.168, cc: '2.0', dx: '11 (FL 11_0)', gl: '4.6', vk: '—', cl: '1.1',

    gaming: 6, ai: 2, use: ['Retro gaming', 'CUDA 2.x legacy apps'],
    wikiSeries: 'gtx400', officialKey: 'gtx400', note: 'First Fermi flagship; high power draw and hot-running 40 nm design.' }),
  g({ name: 'GeForce GTX 580', family: 'GTX', generation: '500', arch: 'Fermi', archKey: 'fermi', released: '2010-11-09', price: 499,
    cuda: 512, tmu: 64, rop: 48, boost: 1544, vram: 1.5, memType: 'GDDR5', bandwidth: 192.4, bus: 384, tdp: 244, process: 40, pcie: pcie2,
    fp32: 1.581, fp64: 0.198, cc: '2.0', dx: '11 (FL 11_0)', gl: '4.6', vk: '—',

    gaming: 7, ai: 2, use: ['Retro gaming'], wikiSeries: 'gtx500', officialKey: 'gtx500' }),
  g({ name: 'GeForce GTX 590', family: 'GTX', generation: '500', arch: 'Fermi', archKey: 'fermi', released: '2011-03-24', price: 699,
    cuda: 1024, tmu: 128, rop: 96, boost: 1215, vram: 3, memType: 'GDDR5', bandwidth: 327.7, bus: 384, tdp: 365, process: 40, pcie: pcie2,
    fp32: 2.488, fp64: 0.311, cc: '2.0', dx: '11 (FL 11_0)', gl: '4.6', vk: '—',

    gaming: 10, ai: 3, use: ['Retro gaming', 'Dual-GPU experiments'], wikiSeries: 'gtx500', officialKey: 'gtx500',
    note: 'Dual GF110 dies on one card — an early dual-GPU enthusiast product.' }),
  g({ name: 'GeForce GTX 680', family: 'GTX', generation: '600', arch: 'Kepler', archKey: 'kepler', released: '2012-03-22', price: 499,
    cuda: 1536, tmu: 128, rop: 32, boost: 1110, vram: 2, memType: 'GDDR5', bandwidth: 192.3, bus: 256, tdp: 195, process: 28, pcie: pcie3,
    fp32: 3.09, fp64: 0.129, cc: '3.0', dx: '11 (FL 11_0)', gl: '4.6', vk: '1.2',

    gaming: 9, ai: 3, use: ['Retro gaming', 'Legacy CUDA'], wikiSeries: 'gtx600', officialKey: 'gtx600',
    note: 'First Kepler flagship: excellent performance-per-watt for its time.' }),
  g({ name: 'GeForce GTX 770', family: 'GTX', generation: '700', arch: 'Kepler', archKey: 'kepler', released: '2013-05-30', price: 399,
    cuda: 1536, tmu: 128, rop: 32, boost: 1130, vram: 2, memType: 'GDDR5', bandwidth: 224, bus: 256, tdp: 230, process: 28, pcie: pcie3,
    fp32: 3.213, fp64: 0.134, cc: '3.0', vk: '1.2',

    gaming: 11, ai: 3, use: ['Retro gaming'], wikiSeries: 'gtx700', officialKey: 'gtx700' }),
  g({ name: 'GeForce GTX 780 Ti', family: 'GTX', generation: '700', arch: 'Kepler', archKey: 'kepler', released: '2013-11-07', price: 699,
    cuda: 2880, tmu: 240, rop: 48, boost: 1019, vram: 3, memType: 'GDDR5', bandwidth: 336.5, bus: 384, tdp: 230, process: 28, pcie: pcie3,
    fp32: 5.046, fp64: 0.210, cc: '3.5', vk: '1.2',

    gaming: 14, ai: 4, use: ['Retro gaming', 'CUDA 3.5 legacy apps'], wikiSeries: 'gtx700', officialKey: 'gtx700' }),
  g({ name: 'GeForce GTX Titan', family: 'GTX / Titan', generation: '700', arch: 'Kepler', archKey: 'kepler', released: '2013-02-21', price: 999,
    cuda: 2688, tmu: 224, rop: 48, boost: 993, vram: 6, memType: 'GDDR5', bandwidth: 288.4, bus: 384, tdp: 230, process: 28, pcie: pcie3,
    fp32: 4.5, fp64: 1.3, cc: '3.5', vk: '1.2',

    gaming: 13, ai: 8, use: ['GPU compute (legacy)', 'FP64 workloads'], wikiSeries: 'gtx700', officialKey: 'titan',
    note: 'Unusually strong FP64 (1/3 rate) for a consumer card — popular with researchers.' }),
  g({ name: 'GeForce GTX 750 Ti', family: 'GTX', generation: '700', arch: 'Maxwell', archKey: 'maxwell', released: '2014-02-18', price: 149,
    cuda: 640, tmu: 40, rop: 16, boost: 1200, vram: 2, memType: 'GDDR5', bandwidth: 86.4, bus: 128, tdp: 60, process: 28, pcie: pcie3,
    fp32: 1.306, fp64: 0.041, cc: '5.0', vk: '1.3',

    gaming: 5, ai: 2, use: ['Light gaming', 'HTPC'], wikiSeries: 'gtx700', officialKey: 'gtx700' }),
  g({ name: 'GeForce GTX 970', family: 'GTX', generation: '900', arch: 'Maxwell', archKey: 'maxwell', released: '2014-09-18', price: 329,
    cuda: 1664, tmu: 104, rop: 56, boost: 1178, vram: 4, memType: 'GDDR5', bandwidth: 224.3, bus: 224, tdp: 145, process: 28, pcie: pcie3,
    fp32: 3.92, fp64: 0.122, cc: '5.2', vk: '1.3',

    gaming: 13, ai: 4, use: ['1080p gaming'], wikiSeries: 'gtx900', officialKey: 'gtx900',
    note: 'Famously shipped with 3.5 GB fast memory + 0.5 GB slow memory segment.' }),
  g({ name: 'GeForce GTX 980', family: 'GTX', generation: '900', arch: 'Maxwell', archKey: 'maxwell', released: '2014-09-18', price: 549,
    cuda: 2048, tmu: 128, rop: 64, boost: 1216, vram: 4, memType: 'GDDR5', bandwidth: 224.3, bus: 256, tdp: 165, process: 28, pcie: pcie3,
    fp32: 4.98, fp64: 0.156, cc: '5.2', vk: '1.3',

    gaming: 15, ai: 4, use: ['1080p gaming'], wikiSeries: 'gtx900', officialKey: 'gtx900' }),
  g({ name: 'GeForce GTX 980 Ti', family: 'GTX', generation: '900', arch: 'Maxwell', archKey: 'maxwell', released: '2015-06-01', price: 649,
    cuda: 2816, tmu: 176, rop: 96, boost: 1075, vram: 6, memType: 'GDDR5', bandwidth: 336.5, bus: 384, tdp: 250, process: 28, pcie: pcie3,
    fp32: 6.05, fp64: 0.189, cc: '5.2', vk: '1.3',

    gaming: 20, ai: 5, use: ['1440p gaming (retro)', 'CUDA 5.x'], wikiSeries: 'gtx900', officialKey: 'gtx900' }),
  g({ name: 'GeForce GTX Titan X', family: 'GTX / Titan', generation: '900', arch: 'Maxwell', archKey: 'maxwell', released: '2015-03-17', price: 999,
    cuda: 3072, tmu: 192, rop: 96, boost: 1075, vram: 12, memType: 'GDDR5', bandwidth: 336.5, bus: 384, tdp: 250, process: 28, pcie: pcie3,
    fp32: 6.6, fp64: 0.206, cc: '5.2', vk: '1.3',

    gaming: 21, ai: 7, use: ['Early deep learning', 'Large VRAM (2015)'], wikiSeries: 'gtx900', officialKey: 'titan',
    note: '12 GB made it a favourite of early deep-learning researchers.' }),
  g({ name: 'GeForce GTX 1050', family: 'GTX', generation: '10', arch: 'Pascal', archKey: 'pascal', released: '2016-10-25', price: 109,
    cuda: 640, tmu: 40, rop: 32, boost: 1455, vram: 2, memType: 'GDDR5', bandwidth: 112, bus: 128, tdp: 75, process: 14, pcie: pcie3,
    fp32: 1.862, fp64: 0.058, cc: '6.1', vk: '1.3',

    gaming: 6, ai: 2, use: ['1080p esports'], wikiSeries: 'gtx10', officialKey: 'gtx10' }),
  g({ name: 'GeForce GTX 1050 Ti', family: 'GTX', generation: '10', arch: 'Pascal', archKey: 'pascal', released: '2016-10-25', price: 139,
    cuda: 768, tmu: 48, rop: 32, boost: 1392, vram: 4, memType: 'GDDR5', bandwidth: 112, bus: 128, tdp: 75, process: 14, pcie: pcie3,
    fp32: 2.138, fp64: 0.067, cc: '6.1', vk: '1.3',

    gaming: 7, ai: 2, use: ['1080p esports'], wikiSeries: 'gtx10', officialKey: 'gtx10' }),
  g({ name: 'GeForce GTX 1060 6GB', family: 'GTX', generation: '10', arch: 'Pascal', archKey: 'pascal', released: '2016-07-19', price: 249,
    cuda: 1280, tmu: 80, rop: 48, boost: 1708, vram: 6, memType: 'GDDR5', bandwidth: 192, bus: 192, tdp: 120, process: 16, pcie: pcie3,
    fp32: 4.37, fp64: 0.137, cc: '6.1', vk: '1.3',

    gaming: 13, ai: 4, use: ['1080p gaming'], wikiSeries: 'gtx10', officialKey: 'gtx10',
    note: 'One of the best-selling gaming GPUs of all time.' }),
  g({ name: 'GeForce GTX 1070', family: 'GTX', generation: '10', arch: 'Pascal', archKey: 'pascal', released: '2016-06-10', price: 379,
    cuda: 1920, tmu: 120, rop: 64, boost: 1683, vram: 8, memType: 'GDDR5', bandwidth: 256, bus: 256, tdp: 150, process: 16, pcie: pcie3,
    fp32: 6.46, fp64: 0.202, cc: '6.1', vk: '1.3', nvlink: false,

    gaming: 21, ai: 6, use: ['1440p gaming'], wikiSeries: 'gtx10', officialKey: 'gtx10' }),
  g({ name: 'GeForce GTX 1070 Ti', family: 'GTX', generation: '10', arch: 'Pascal', archKey: 'pascal', released: '2017-11-02', price: 449,
    cuda: 2432, tmu: 152, rop: 64, boost: 1683, vram: 8, memType: 'GDDR5', bandwidth: 256, bus: 256, tdp: 180, process: 16, pcie: pcie3,
    fp32: 8.19, fp64: 0.256, cc: '6.1', vk: '1.3',

    gaming: 24, ai: 7, use: ['1440p gaming'], wikiSeries: 'gtx10', officialKey: 'gtx10' }),
  g({ name: 'GeForce GTX 1080', family: 'GTX', generation: '10', arch: 'Pascal', archKey: 'pascal', released: '2016-05-27', price: 599,
    cuda: 2560, tmu: 160, rop: 64, boost: 1733, vram: 8, memType: 'GDDR5X', bandwidth: 320, bus: 256, tdp: 180, process: 16, pcie: pcie3,
    fp32: 8.87, fp64: 0.277, cc: '6.1', vk: '1.3',

    gaming: 26, ai: 8, use: ['1440p gaming', 'CUDA 6.1'], wikiSeries: 'gtx10', officialKey: 'gtx10',
    note: 'First GDDR5X consumer card.' }),
  g({ name: 'GeForce GTX 1080 Ti', family: 'GTX', generation: '10', arch: 'Pascal', archKey: 'pascal', released: '2017-03-10', price: 699,
    cuda: 3584, tmu: 224, rop: 88, boost: 1582, vram: 11, memType: 'GDDR5X', bandwidth: 484, bus: 352, tdp: 250, process: 16, pcie: pcie3,
    fp32: 11.34, fp64: 0.354, cc: '6.1', vk: '1.3',

    gaming: 33, ai: 10, use: ['4K gaming (retro)', 'CUDA 6.1'], wikiSeries: 'gtx10', officialKey: 'gtx10',
    note: 'The last Pascal flagship and a legendary value champion.' }),
  g({ name: 'NVIDIA Titan Xp', family: 'GTX / Titan', generation: '10', arch: 'Pascal', archKey: 'pascal', released: '2017-04-06', price: 1200,
    cuda: 3840, tmu: 240, rop: 96, boost: 1582, vram: 12, memType: 'GDDR5X', bandwidth: 547.7, bus: 384, tdp: 250, process: 16, pcie: pcie3,
    fp32: 12.15, fp64: 0.38, cc: '6.1', vk: '1.3',

    gaming: 34, ai: 11, use: ['Deep learning (legacy)', '4K gaming'], wikiSeries: 'gtx10', officialKey: 'titan' }),
  g({ name: 'GeForce GTX 1630', family: 'GTX', generation: '16', arch: 'Turing', archKey: 'turing', released: '2022-06-28', price: null,
    cuda: 512, tmu: 32, rop: 16, boost: 1785, vram: 4, memType: 'GDDR6', bandwidth: 96, bus: 64, tdp: 75, process: 12, pcie: pcie3,
    fp32: 1.83, fp64: 0.057, fp16: 3.66, cc: '7.5', vk: '1.3',
    dlss: 'No', dlssNote: 'Turing TU117 lacks tensor cores — no DLSS',

    gaming: 7, ai: 2, use: ['1080p esports', 'Low-power builds'], wikiSeries: 'gtx16', officialKey: 'gtx16',
    note: 'Late 2022 TU117 refresh with a 64-bit memory bus. Launched without a published NVIDIA MSRP and reviewed poorly against older cards.' }),
  g({ name: 'GeForce GTX 1650', family: 'GTX', generation: '16', arch: 'Turing', archKey: 'turing', released: '2019-04-23', price: 149,
    cuda: 896, tmu: 56, rop: 32, boost: 1665, vram: 4, memType: 'GDDR5', bandwidth: 128, bus: 128, tdp: 75, process: 12, pcie: pcie3,
    fp32: 2.98, fp64: 0.093, fp16: 5.97, cc: '7.5', vk: '1.3',
    dlss: 'No', dlssNote: 'Turing TU117 lacks tensor cores — no DLSS',

    gaming: 9, ai: 3, use: ['1080p esports', 'Low-power builds'], wikiSeries: 'gtx16', officialKey: 'gtx16',
    note: 'Turing-based but no RT or tensor cores — gaming only.' }),
  g({ name: 'GeForce GTX 1650 Super', family: 'GTX', generation: '16', arch: 'Turing', archKey: 'turing', released: '2019-11-22', price: 159,
    cuda: 1280, tmu: 80, rop: 32, boost: 1725, vram: 4, memType: 'GDDR6', bandwidth: 192, bus: 128, tdp: 100, process: 12, pcie: pcie3,
    fp32: 4.42, fp64: 0.138, fp16: 8.83, cc: '7.5', vk: '1.3',
    dlss: 'No',
    gaming: 13, ai: 4, use: ['1080p gaming'], wikiSeries: 'gtx16', officialKey: 'gtx16' }),
  g({ name: 'GeForce GTX 1660', family: 'GTX', generation: '16', arch: 'Turing', archKey: 'turing', released: '2019-03-14', price: 219,
    cuda: 1408, tmu: 88, rop: 48, boost: 1785, vram: 6, memType: 'GDDR5', bandwidth: 192, bus: 192, tdp: 120, process: 12, pcie: pcie3,
    fp32: 5.03, fp64: 0.157, fp16: 10.05, cc: '7.5', vk: '1.3',
    dlss: 'No',
    gaming: 14, ai: 4, use: ['1080p gaming'], wikiSeries: 'gtx16', officialKey: 'gtx16' }),
  g({ name: 'GeForce GTX 1660 Super', family: 'GTX', generation: '16', arch: 'Turing', archKey: 'turing', released: '2019-10-29', price: 229,
    cuda: 1408, tmu: 88, rop: 48, boost: 1785, vram: 6, memType: 'GDDR6', bandwidth: 336, bus: 192, tdp: 125, process: 12, pcie: pcie3,
    fp32: 5.03, fp64: 0.157, fp16: 10.05, cc: '7.5', vk: '1.3',
    dlss: 'No',
    gaming: 17, ai: 5, use: ['1080p gaming'], wikiSeries: 'gtx16', officialKey: 'gtx16' }),
  g({ name: 'GeForce GTX 1660 Ti', family: 'GTX', generation: '16', arch: 'Turing', archKey: 'turing', released: '2019-02-22', price: 279,
    cuda: 1536, tmu: 96, rop: 48, boost: 1770, vram: 6, memType: 'GDDR6', bandwidth: 288, bus: 192, tdp: 120, process: 12, pcie: pcie3,
    fp32: 5.44, fp64: 0.17, fp16: 10.88, cc: '7.5', vk: '1.3',
    dlss: 'No',
    gaming: 19, ai: 5, use: ['1080p / 1440p gaming'], wikiSeries: 'gtx16', officialKey: 'gtx16' }),
]

/* ─────────────────────────────── GeForce RTX ─────────────────────────────── */

const rtx = [
  g({ name: 'GeForce RTX 2060', family: 'RTX', generation: '20', arch: 'Turing', archKey: 'turing', released: '2019-01-15', price: 349,
    cuda: 1920, tmu: 120, rop: 48, rt: 30, tensor: 240, tensorGen: '2nd gen', boost: 1680, vram: 6, memType: 'GDDR6', bandwidth: 336, bus: 192, tdp: 160, process: 12, pcie: pcie3,
    fp32: 6.45, fp16: 12.9, fp64: 0.202, tensorTF: 51.6, cc: '7.5', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 1 / 2 / 3 / 4 / 4.5 SR', dlssNote: 'DLSS upscaling + Ray Reconstruction; no Frame Generation',

    gaming: 21, ai: 12, use: ['1080p gaming', 'Ray tracing entry', 'DLSS'], wikiSeries: 'rtx20', officialKey: 'rtx20' }),
  g({ name: 'GeForce RTX 2060 Super', family: 'RTX', generation: '20', arch: 'Turing', archKey: 'turing', released: '2019-07-09', price: 399,
    cuda: 2176, tmu: 136, rop: 64, rt: 34, tensor: 272, tensorGen: '2nd gen', boost: 1650, vram: 8, memType: 'GDDR6', bandwidth: 448, bus: 256, tdp: 175, process: 12, pcie: pcie3,
    fp32: 7.18, fp16: 14.36, fp64: 0.224, tensorTF: 57.4, cc: '7.5', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 1 / 2 / 3 / 4 / 4.5 SR', dlssNote: 'DLSS upscaling; no Frame Generation',

    gaming: 25, ai: 14, use: ['1080p gaming', 'DLSS'], wikiSeries: 'rtx20', officialKey: 'rtx20' }),
  g({ name: 'GeForce RTX 2070', family: 'RTX', generation: '20', arch: 'Turing', archKey: 'turing', released: '2018-10-17', price: 499,
    cuda: 2304, tmu: 144, rop: 64, rt: 36, tensor: 288, tensorGen: '2nd gen', boost: 1620, vram: 8, memType: 'GDDR6', bandwidth: 448, bus: 256, tdp: 175, process: 12, pcie: pcie3,
    fp32: 7.46, fp16: 14.93, fp64: 0.233, tensorTF: 59.7, cc: '7.5', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 1 / 2 / 3 / 4 / 4.5 SR',
    gaming: 27, ai: 15, use: ['1440p gaming', 'Ray tracing'], wikiSeries: 'rtx20', officialKey: 'rtx20' }),
  g({ name: 'GeForce RTX 2070 Super', family: 'RTX', generation: '20', arch: 'Turing', archKey: 'turing', released: '2019-07-09', price: 499,
    cuda: 2560, tmu: 160, rop: 64, rt: 40, tensor: 320, tensorGen: '2nd gen', boost: 1770, vram: 8, memType: 'GDDR6', bandwidth: 448, bus: 256, tdp: 215, process: 12, pcie: pcie3,
    fp32: 9.06, fp16: 18.13, fp64: 0.283, tensorTF: 72.5, cc: '7.5', vk: '1.3', rayTracing: true, nvlink: true,
    dlss: 'DLSS 1 / 2 / 3 / 4 / 4.5 SR',
    gaming: 31, ai: 18, use: ['1440p gaming', 'NVLink (2-way)'], wikiSeries: 'rtx20', officialKey: 'rtx20' }),
  g({ name: 'GeForce RTX 2080', family: 'RTX', generation: '20', arch: 'Turing', archKey: 'turing', released: '2018-09-20', price: 699,
    cuda: 2944, tmu: 184, rop: 64, rt: 46, tensor: 368, tensorGen: '2nd gen', boost: 1710, vram: 8, memType: 'GDDR6', bandwidth: 448, bus: 256, tdp: 215, process: 12, pcie: pcie3,
    fp32: 10.07, fp16: 20.14, fp64: 0.315, tensorTF: 80.5, cc: '7.5', vk: '1.3', rayTracing: true, nvlink: true,
    dlss: 'DLSS 1 / 2 / 3 / 4 / 4.5 SR',
    gaming: 33, ai: 20, use: ['1440p / 4K gaming', 'NVLink'], wikiSeries: 'rtx20', officialKey: 'rtx20' }),
  g({ name: 'GeForce RTX 2080 Super', family: 'RTX', generation: '20', arch: 'Turing', archKey: 'turing', released: '2019-07-23', price: 699,
    cuda: 3072, tmu: 192, rop: 64, rt: 48, tensor: 384, tensorGen: '2nd gen', boost: 1815, vram: 8, memType: 'GDDR6', bandwidth: 496, bus: 256, tdp: 250, process: 12, pcie: pcie3,
    fp32: 11.15, fp16: 22.3, fp64: 0.349, tensorTF: 89.2, cc: '7.5', vk: '1.3', rayTracing: true, nvlink: true,
    dlss: 'DLSS 1 / 2 / 3 / 4 / 4.5 SR',
    gaming: 36, ai: 22, use: ['1440p gaming', 'NVLink'], wikiSeries: 'rtx20', officialKey: 'rtx20' }),
  g({ name: 'GeForce RTX 2080 Ti', family: 'RTX', generation: '20', arch: 'Turing', archKey: 'turing', released: '2018-09-27', price: 999,
    cuda: 4352, tmu: 272, rop: 88, rt: 68, tensor: 544, tensorGen: '2nd gen', boost: 1545, vram: 11, memType: 'GDDR6', bandwidth: 616, bus: 352, tdp: 250, process: 12, pcie: pcie3,
    fp32: 13.45, fp16: 26.9, fp64: 0.421, tensorTF: 107.6, cc: '7.5', vk: '1.3', rayTracing: true, nvlink: true,
    dlss: 'DLSS 1 / 2 / 3 / 4 / 4.5 SR',
    gaming: 43, ai: 27, use: ['4K gaming', 'DLSS', 'NVLink'], wikiSeries: 'rtx20', officialKey: 'rtx20',
    note: 'First card to bring real-time ray tracing to the mainstream — though expensive.' }),
  g({ name: 'NVIDIA Titan RTX', family: 'RTX / Titan', generation: '20', arch: 'Turing', archKey: 'turing', released: '2018-12-18', price: 2499,
    cuda: 4608, tmu: 288, rop: 96, rt: 72, tensor: 576, tensorGen: '2nd gen', boost: 1770, vram: 24, memType: 'GDDR6', bandwidth: 672, bus: 384, tdp: 280, process: 12, pcie: pcie3,
    fp32: 16.31, fp16: 32.6, fp64: 0.51, tensorTF: 130.5, cc: '7.5', vk: '1.3', rayTracing: true, nvlink: true,
    dlss: 'DLSS 1 / 2 / 3 / 4 / 4.5 SR',
    gaming: 46, ai: 36, use: ['AI research', '24 GB VRAM', 'NVLink'], wikiSeries: 'rtx20', officialKey: 'titan' }),

  g({ name: 'GeForce RTX 3050', family: 'RTX', generation: '30', arch: 'Ampere', archKey: 'ampere', released: '2022-01-27', price: 249,
    cuda: 2560, tmu: 80, rop: 32, rt: 20, tensor: 80, tensorGen: '3rd gen', boost: 1777, vram: 8, memType: 'GDDR6', bandwidth: 224, bus: 128, tdp: 130, process: 8, pcie: pcie4,
    fp32: 9.1, fp16: 9.1, fp64: 0.142, tensorTF: 36.4, cc: '8.6', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR', dlssNote: 'DLSS Super Resolution; Frame Generation not supported',

    gaming: 18, ai: 11, use: ['1080p gaming', 'CUDA 8.6'], wikiSeries: 'rtx30', officialKey: 'rtx30' }),
  g({ name: 'GeForce RTX 3060', family: 'RTX', generation: '30', arch: 'Ampere', archKey: 'ampere', released: '2021-02-25', price: 329,
    cuda: 3584, tmu: 112, rop: 48, rt: 28, tensor: 112, tensorGen: '3rd gen', boost: 1777, vram: 12, memType: 'GDDR6', bandwidth: 360, bus: 192, tdp: 170, process: 8, pcie: pcie4,
    fp32: 12.74, fp16: 12.74, fp64: 0.199, tensorTF: 51.2, cc: '8.6', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR',
    gaming: 30, ai: 18, use: ['1080p / 1440p', '12 GB for AI'], wikiSeries: 'rtx30', officialKey: 'rtx30',
    note: '12 GB at $329 made it a popular budget AI card.' }),
  g({ name: 'GeForce RTX 3060 Ti', family: 'RTX', generation: '30', arch: 'Ampere', archKey: 'ampere', released: '2020-12-02', price: 399,
    cuda: 4864, tmu: 152, rop: 80, rt: 38, tensor: 152, tensorGen: '3rd gen', boost: 1665, vram: 8, memType: 'GDDR6', bandwidth: 448, bus: 256, tdp: 200, process: 8, pcie: pcie4,
    fp32: 16.2, fp16: 16.2, fp64: 0.253, tensorTF: 64.8, cc: '8.6', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR',
    gaming: 41, ai: 24, use: ['1440p gaming', 'DLSS'], wikiSeries: 'rtx30', officialKey: 'rtx30' }),
  g({ name: 'GeForce RTX 3070', family: 'RTX', generation: '30', arch: 'Ampere', archKey: 'ampere', released: '2020-10-29', price: 499,
    cuda: 5888, tmu: 184, rop: 96, rt: 46, tensor: 184, tensorGen: '3rd gen', boost: 1725, vram: 8, memType: 'GDDR6', bandwidth: 448, bus: 256, tdp: 220, process: 8, pcie: pcie4,
    fp32: 20.31, fp16: 20.31, fp64: 0.317, tensorTF: 81.3, cc: '8.6', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR',
    gaming: 47, ai: 28, use: ['1440p gaming', 'Ray tracing'], wikiSeries: 'rtx30', officialKey: 'rtx30' }),
  g({ name: 'GeForce RTX 3070 Ti', family: 'RTX', generation: '30', arch: 'Ampere', archKey: 'ampere', released: '2021-06-10', price: 599,
    cuda: 6144, tmu: 192, rop: 96, rt: 48, tensor: 192, tensorGen: '3rd gen', boost: 1770, vram: 8, memType: 'GDDR6X', bandwidth: 608, bus: 256, tdp: 290, process: 8, pcie: pcie4,
    fp32: 21.7, fp16: 21.7, fp64: 0.34, tensorTF: 87, cc: '8.6', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR',
    gaming: 50, ai: 30, use: ['1440p gaming'], wikiSeries: 'rtx30', officialKey: 'rtx30' }),
  g({ name: 'GeForce RTX 3080', family: 'RTX', generation: '30', arch: 'Ampere', archKey: 'ampere', released: '2020-09-17', price: 699,
    cuda: 8704, tmu: 272, rop: 96, rt: 68, tensor: 272, tensorGen: '3rd gen', boost: 1710, vram: 10, memType: 'GDDR6X', bandwidth: 760, bus: 320, tdp: 320, process: 8, pcie: pcie4,
    fp32: 29.77, fp16: 29.77, fp64: 0.465, tensorTF: 119, cc: '8.6', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR',
    gaming: 62, ai: 36, use: ['4K gaming', 'Ray tracing', 'AI'], wikiSeries: 'rtx30', officialKey: 'rtx30' }),
  g({ name: 'GeForce RTX 3080 12GB', family: 'RTX', generation: '30', arch: 'Ampere', archKey: 'ampere', released: '2022-01-11', price: 799,
    cuda: 8960, tmu: 280, rop: 96, rt: 70, tensor: 280, tensorGen: '3rd gen', boost: 1710, vram: 12, memType: 'GDDR6X', bandwidth: 912, bus: 384, tdp: 350, process: 8, pcie: pcie4,
    fp32: 30.64, fp16: 30.64, fp64: 0.478, tensorTF: 122, cc: '8.6', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR',
    gaming: 65, ai: 38, use: ['4K gaming', '12 GB VRAM'], wikiSeries: 'rtx30', officialKey: 'rtx30' }),
  g({ name: 'GeForce RTX 3080 Ti', family: 'RTX', generation: '30', arch: 'Ampere', archKey: 'ampere', released: '2021-06-03', price: 1199,
    cuda: 10240, tmu: 320, rop: 112, rt: 80, tensor: 320, tensorGen: '3rd gen', boost: 1665, vram: 12, memType: 'GDDR6X', bandwidth: 912, bus: 384, tdp: 350, process: 8, pcie: pcie4,
    fp32: 34.1, fp16: 34.1, fp64: 0.533, tensorTF: 136, cc: '8.6', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR',
    gaming: 68, ai: 44, use: ['4K gaming', 'AI inference'], wikiSeries: 'rtx30', officialKey: 'rtx30' }),
  g({ name: 'GeForce RTX 3090', family: 'RTX', generation: '30', arch: 'Ampere', archKey: 'ampere', released: '2020-09-24', price: 1499,
    cuda: 10496, tmu: 328, rop: 112, rt: 82, tensor: 328, tensorGen: '3rd gen', boost: 1695, vram: 24, memType: 'GDDR6X', bandwidth: 936, bus: 384, tdp: 350, process: 8, pcie: pcie4,
    fp32: 35.58, fp16: 35.58, fp64: 0.556, tensorTF: 142, cc: '8.6', vk: '1.3', rayTracing: true, nvlink: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR',
    gaming: 70, ai: 52, use: ['AI training', '24 GB VRAM', 'NVLink'], wikiSeries: 'rtx30', officialKey: 'rtx30',
    note: '24 GB made it the consumer AI workhorse of the Ampere era.' }),
  g({ name: 'GeForce RTX 3090 Ti', family: 'RTX', generation: '30', arch: 'Ampere', archKey: 'ampere', released: '2022-03-29', price: 1999,
    cuda: 10752, tmu: 336, rop: 112, rt: 84, tensor: 336, tensorGen: '3rd gen', boost: 1860, vram: 24, memType: 'GDDR6X', bandwidth: 1008, bus: 384, tdp: 450, process: 8, pcie: pcie4,
    fp32: 39.99, fp16: 39.99, fp64: 0.625, tensorTF: 160, cc: '8.6', vk: '1.3', rayTracing: true, nvlink: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR',
    gaming: 75, ai: 56, use: ['4K gaming', 'AI training'], wikiSeries: 'rtx30', officialKey: 'rtx30' }),

  g({ name: 'GeForce RTX 4060', family: 'RTX', generation: '40', arch: 'Ada Lovelace', archKey: 'ada', released: '2023-06-29', price: 299,
    cuda: 3072, tmu: 96, rop: 48, rt: 24, tensor: 96, tensorGen: '4th gen', boost: 2460, vram: 8, memType: 'GDDR6', bandwidth: 272, bus: 128, tdp: 115, process: 5, pcie: 'PCIe 4.0 x8',
    fp32: 15.11, fp16: 15.11, fp64: 0.236, tensorTF: 60.6, cc: '8.9', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 (FG + SR)', dlssNote: 'DLSS 3 Frame Generation supported',

    gaming: 36, ai: 21, use: ['1080p gaming', 'Frame Generation'], wikiSeries: 'rtx40', officialKey: 'rtx40',
    note: 'Very efficient but x8 PCIe link and 8 GB limit high-end use.' }),
  g({ name: 'GeForce RTX 4060 Ti', family: 'RTX', generation: '40', arch: 'Ada Lovelace', archKey: 'ada', released: '2023-05-24', price: 399,
    cuda: 4352, tmu: 136, rop: 48, rt: 34, tensor: 136, tensorGen: '4th gen', boost: 2540, vram: 8, memType: 'GDDR6', bandwidth: 288, bus: 128, tdp: 160, process: 5, pcie: 'PCIe 4.0 x8',
    fp32: 22.06, fp16: 22.06, fp64: 0.345, tensorTF: 88.2, cc: '8.9', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 (FG + SR)',
    gaming: 43, ai: 25, use: ['1080p / 1440p', 'Frame Generation'], wikiSeries: 'rtx40', officialKey: 'rtx40' }),
  g({ name: 'GeForce RTX 4070', family: 'RTX', generation: '40', arch: 'Ada Lovelace', archKey: 'ada', released: '2023-04-13', price: 599,
    cuda: 5888, tmu: 184, rop: 64, rt: 46, tensor: 184, tensorGen: '4th gen', boost: 2475, vram: 12, memType: 'GDDR6X', bandwidth: 504, bus: 192, tdp: 200, process: 5, pcie: pcie4,
    fp32: 29.15, fp16: 29.15, fp64: 0.455, tensorTF: 116.8, cc: '8.9', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 (FG + SR)',
    gaming: 56, ai: 32, use: ['1440p gaming', 'Frame Generation'], wikiSeries: 'rtx40', officialKey: 'rtx40' }),
  g({ name: 'GeForce RTX 4070 Super', family: 'RTX', generation: '40', arch: 'Ada Lovelace', archKey: 'ada', released: '2024-01-17', price: 599,
    cuda: 7168, tmu: 224, rop: 80, rt: 56, tensor: 224, tensorGen: '4th gen', boost: 2475, vram: 12, memType: 'GDDR6X', bandwidth: 504, bus: 192, tdp: 220, process: 5, pcie: pcie4,
    fp32: 35.48, fp16: 35.48, fp64: 0.554, tensorTF: 142, cc: '8.9', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 (FG + SR)',
    gaming: 63, ai: 36, use: ['1440p gaming', 'DLSS 3'], wikiSeries: 'rtx40', officialKey: 'rtx40' }),
  g({ name: 'GeForce RTX 4070 Ti', family: 'RTX', generation: '40', arch: 'Ada Lovelace', archKey: 'ada', released: '2023-01-05', price: 799,
    cuda: 7680, tmu: 240, rop: 80, rt: 60, tensor: 240, tensorGen: '4th gen', boost: 2610, vram: 12, memType: 'GDDR6X', bandwidth: 504, bus: 192, tdp: 285, process: 5, pcie: pcie4,
    fp32: 40.09, fp16: 40.09, fp64: 0.626, tensorTF: 160.4, cc: '8.9', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 (FG + SR)',
    gaming: 70, ai: 40, use: ['1440p / 4K', 'DLSS 3'], wikiSeries: 'rtx40', officialKey: 'rtx40' }),
  g({ name: 'GeForce RTX 4070 Ti Super', family: 'RTX', generation: '40', arch: 'Ada Lovelace', archKey: 'ada', released: '2024-01-24', price: 799,
    cuda: 8448, tmu: 264, rop: 96, rt: 66, tensor: 264, tensorGen: '4th gen', boost: 2610, vram: 16, memType: 'GDDR6X', bandwidth: 672, bus: 256, tdp: 285, process: 5, pcie: pcie4,
    fp32: 44.1, fp16: 44.1, fp64: 0.689, tensorTF: 176, cc: '8.9', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 (FG + SR)',
    gaming: 74, ai: 45, use: ['1440p / 4K', '16 GB VRAM'], wikiSeries: 'rtx40', officialKey: 'rtx40' }),
  g({ name: 'GeForce RTX 4080', family: 'RTX', generation: '40', arch: 'Ada Lovelace', archKey: 'ada', released: '2022-11-16', price: 1199,
    cuda: 9728, tmu: 304, rop: 112, rt: 76, tensor: 304, tensorGen: '4th gen', boost: 2505, vram: 16, memType: 'GDDR6X', bandwidth: 716.8, bus: 256, tdp: 320, process: 5, pcie: pcie4,
    fp32: 48.74, fp16: 48.74, fp64: 0.762, tensorTF: 194.9, cc: '8.9', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 (FG + SR)',
    gaming: 81, ai: 52, use: ['4K gaming', 'AI inference'], wikiSeries: 'rtx40', officialKey: 'rtx40' }),
  g({ name: 'GeForce RTX 4080 Super', family: 'RTX', generation: '40', arch: 'Ada Lovelace', archKey: 'ada', released: '2024-01-31', price: 999,
    cuda: 10240, tmu: 320, rop: 112, rt: 80, tensor: 320, tensorGen: '4th gen', boost: 2550, vram: 16, memType: 'GDDR6X', bandwidth: 736, bus: 256, tdp: 320, process: 5, pcie: pcie4,
    fp32: 51.3, fp16: 51.3, fp64: 0.802, tensorTF: 205, cc: '8.9', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 (FG + SR)',
    gaming: 85, ai: 55, use: ['4K gaming', 'AI inference'], wikiSeries: 'rtx40', officialKey: 'rtx40' }),
  g({ name: 'GeForce RTX 4090', family: 'RTX', generation: '40', arch: 'Ada Lovelace', archKey: 'ada', released: '2022-10-12', price: 1599,
    cuda: 16384, tmu: 512, rop: 128, rt: 128, tensor: 512, tensorGen: '4th gen', boost: 2520, vram: 24, memType: 'GDDR6X', bandwidth: 1008, bus: 384, tdp: 450, process: 5, pcie: pcie4,
    fp32: 82.58, fp16: 82.58, fp64: 1.29, tensorTF: 330.3, cc: '8.9', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 (FG + SR)', dlssNote: 'DLSS 3 Frame Generation; DLSS 4.5 Super Resolution',

    gaming: 100, ai: 72, use: ['4K max settings', 'AI training', 'Content creation'], wikiSeries: 'rtx40', officialKey: 'rtx40',
    note: 'Benchmark reference for the gaming index. 12VHPWR connector requires careful seating.' }),

  g({ name: 'GeForce RTX 5050', family: 'RTX', generation: '50', arch: 'Blackwell', archKey: 'blackwell', released: '2025-07-01', price: 249,
    cuda: 2560, tmu: 80, rop: 32, rt: 20, tensor: 80, tensorGen: '5th gen', boost: 2570, vram: 8, memType: 'GDDR6', bandwidth: 320, bus: 128, tdp: 130, process: '4N (5 nm)', pcie: 'PCIe 5.0 x8',
    fp32: 13.2, fp16: 13.2, fp64: 0.21, tensorTF: 52.6, cc: '12.0', vk: '1.4', gl: '4.6', rayTracing: true,
    dlss: 'DLSS 4 / 4.5 / 5', dlssNote: 'DLSS 4.5 SR + up to 6× Multi Frame Generation + DLSS 5',

    gaming: 25, ai: 16, use: ['1080p esports', 'DLSS 5 entry'], wikiSeries: 'rtx50', officialKey: 'rtx50',
    note: 'Only RTX 50 card with GDDR6 instead of GDDR7; PCIe 5.0 x8.' }),
  g({ name: 'GeForce RTX 5060', family: 'RTX', generation: '50', arch: 'Blackwell', archKey: 'blackwell', released: '2025-05-19', price: 299,
    cuda: 3840, tmu: 120, rop: 48, rt: 30, tensor: 120, tensorGen: '5th gen', boost: 2500, vram: 8, memType: 'GDDR7', bandwidth: 448, bus: 128, tdp: 145, process: '4N (5 nm)', pcie: 'PCIe 5.0 x8',
    fp32: 19.2, fp16: 19.2, fp64: 0.3, tensorTF: 76.8, cc: '12.0', vk: '1.4', rayTracing: true,
    dlss: 'DLSS 4 / 4.5 / 5',
    gaming: 36, ai: 22, use: ['1080p gaming', 'DLSS 5'], wikiSeries: 'rtx50', officialKey: 'rtx50' }),
  g({ name: 'GeForce RTX 5060 Ti', family: 'RTX', generation: '50', arch: 'Blackwell', archKey: 'blackwell', released: '2025-04-16', price: 379,
    cuda: 4608, tmu: 144, rop: 48, rt: 36, tensor: 144, tensorGen: '5th gen', boost: 2570, vram: 8, memType: 'GDDR7', bandwidth: 448, bus: 128, tdp: 180, process: '4N (5 nm)', pcie: 'PCIe 5.0 x8',
    fp32: 23.7, fp16: 23.7, fp64: 0.37, tensorTF: 94.9, cc: '12.0', vk: '1.4', rayTracing: true,
    dlss: 'DLSS 4 / 4.5 / 5',
    gaming: 44, ai: 27, use: ['1440p gaming', 'DLSS 5'], wikiSeries: 'rtx50', officialKey: 'rtx50',
    note: 'Also sold as a 16 GB variant (MSRP $429) — strongly preferred for AI work.' }),
  g({ name: 'GeForce RTX 5070', family: 'RTX', generation: '50', arch: 'Blackwell', archKey: 'blackwell', released: '2025-03-05', price: 549,
    cuda: 6144, tmu: 192, rop: 96, rt: 48, tensor: 192, tensorGen: '5th gen', boost: 2510, vram: 12, memType: 'GDDR7', bandwidth: 672, bus: 192, tdp: 250, process: '4N (5 nm)', pcie: pcie5,
    fp32: 30.9, fp16: 30.9, fp64: 0.48, tensorTF: 123.5, cc: '12.0', vk: '1.4', rayTracing: true,
    dlss: 'DLSS 4 / 4.5 / 5',
    gaming: 60, ai: 37, use: ['1440p gaming', 'DLSS 5'], wikiSeries: 'rtx50', officialKey: 'rtx50' }),
  g({ name: 'GeForce RTX 5070 Ti', family: 'RTX', generation: '50', arch: 'Blackwell', archKey: 'blackwell', released: '2025-02-20', price: 749,
    cuda: 8960, tmu: 280, rop: 112, rt: 70, tensor: 280, tensorGen: '5th gen', boost: 2450, vram: 16, memType: 'GDDR7', bandwidth: 896, bus: 256, tdp: 300, process: '4N (5 nm)', pcie: pcie5,
    fp32: 43.9, fp16: 43.9, fp64: 0.69, tensorTF: 177.4, cc: '12.0', vk: '1.4', rayTracing: true,
    dlss: 'DLSS 4 / 4.5 / 5',
    gaming: 76, ai: 48, use: ['1440p / 4K', 'AI inference'], wikiSeries: 'rtx50', officialKey: 'rtx50' }),
  g({ name: 'GeForce RTX 5080', family: 'RTX', generation: '50', arch: 'Blackwell', archKey: 'blackwell', released: '2025-01-30', price: 999,
    cuda: 10752, tmu: 336, rop: 112, rt: 84, tensor: 336, tensorGen: '5th gen', boost: 2620, vram: 16, memType: 'GDDR7', bandwidth: 960, bus: 256, tdp: 360, process: '4N (5 nm)', pcie: pcie5,
    fp32: 56.3, fp16: 56.3, fp64: 0.88, tensorTF: 225.1, cc: '12.0', vk: '1.4', rayTracing: true,
    dlss: 'DLSS 4 / 4.5 / 5',
    gaming: 96, ai: 66, use: ['4K gaming', 'AI inference', 'DLSS 5'], wikiSeries: 'rtx50', officialKey: 'rtx50' }),
  g({ name: 'GeForce RTX 5090', family: 'RTX', generation: '50', arch: 'Blackwell', archKey: 'blackwell', released: '2025-01-30', price: 1999,
    cuda: 21760, tmu: 680, rop: 176, rt: 170, tensor: 680, tensorGen: '5th gen', boost: 2410, vram: 32, memType: 'GDDR7', bandwidth: 1792, bus: 512, tdp: 575, process: '4N (5 nm)', pcie: pcie5,
    fp32: 104.8, fp16: 104.8, fp64: 1.64, tensorTF: 419.2, cc: '12.0', vk: '1.4', rayTracing: true,
    dlss: 'DLSS 4 / 4.5 / 5', dlssNote: 'Up to 6× Multi Frame Generation; DLSS 5 exclusive',

    gaming: 133, ai: 100, use: ['4K max / 8K', 'Local LLM', 'AI research'], wikiSeries: 'rtx50', officialKey: 'rtx50',
    note: 'Reference for the AI index. 575 W TDP — check PSU and 12V-2×6 cabling.' }),
]

/* ─────────────────────────────── Quadro / NVIDIA RTX workstation ─────────────────────────────── */

const quadro = [
  g({ name: 'Quadro FX 5800', family: 'Quadro', segment: 'Workstation', generation: 'FX', arch: 'Tesla', archKey: 'tesla', released: '2008-11-10', price: 2999,
    cuda: 240, boost: 1300, vram: 4, memType: 'GDDR5', bandwidth: 102.4, bus: 256, tdp: 150, process: 55, pcie: pcie2,
    fp32: 0.62, fp64: 0.078, cc: '1.3', dx: '10', gl: '3.3', vk: '—',

    gaming: 4, ai: 2, use: ['CAD (legacy)', 'Legacy CUDA'], wikiSeries: 'quadro', officialKey: 'quadro',
    note: 'Early CUDA workstation card; compute capability 1.3 is unsupported by modern frameworks.' }),
  g({ name: 'Quadro 4000', family: 'Quadro', segment: 'Workstation', generation: '4000', arch: 'Fermi', archKey: 'fermi', released: '2010-11-02', price: 1299,
    cuda: 256, boost: 950, vram: 2, memType: 'GDDR5', bandwidth: 89.6, bus: 256, tdp: 142, process: 40, pcie: pcie2,
    fp32: 0.49, fp64: 0.061, cc: '2.0', dx: '11', vk: '—',

    gaming: 5, ai: 3, use: ['CAD (legacy)', 'Legacy CUDA'], wikiSeries: 'quadro', officialKey: 'quadro' }),
  g({ name: 'Quadro 6000', family: 'Quadro', segment: 'Workstation', generation: '6000', arch: 'Fermi', archKey: 'fermi', released: '2010-12-10', price: 4599,
    cuda: 448, boost: 1150, vram: 6, memType: 'GDDR5 ECC', bandwidth: 144, bus: 384, tdp: 204, process: 40, pcie: pcie2,
    fp32: 1.03, fp64: 0.129, cc: '2.0', dx: '11', vk: '—', ecc: true,

    gaming: 7, ai: 4, use: ['CAD (legacy)', 'ECC VRAM'], wikiSeries: 'quadro', officialKey: 'quadro' }),
  g({ name: 'Quadro K2000', family: 'Quadro', segment: 'Workstation', generation: 'K', arch: 'Kepler', archKey: 'kepler', released: '2013-03-01', price: 599,
    cuda: 384, boost: 954, vram: 2, memType: 'GDDR5', bandwidth: 64, bus: 128, tdp: 51, process: 28, pcie: pcie3,
    fp32: 0.73, fp64: 0.03, cc: '3.0', vk: '1.2',

    gaming: 5, ai: 3, use: ['CAD / DCC', 'Multi-monitor'], wikiSeries: 'quadro', officialKey: 'quadro' }),
  g({ name: 'Quadro K4000', family: 'Quadro', segment: 'Workstation', generation: 'K', arch: 'Kepler', archKey: 'kepler', released: '2013-03-01', price: 1299,
    cuda: 768, boost: 800, vram: 3, memType: 'GDDR5', bandwidth: 134, bus: 192, tdp: 80, process: 28, pcie: pcie3,
    fp32: 1.23, fp64: 0.05, cc: '3.0', vk: '1.2',

    gaming: 7, ai: 4, use: ['CAD / DCC'], wikiSeries: 'quadro', officialKey: 'quadro' }),
  g({ name: 'Quadro K6000', family: 'Quadro', segment: 'Workstation', generation: 'K', arch: 'Kepler', archKey: 'kepler', released: '2013-07-23', price: 4999,
    cuda: 2880, boost: 1500, vram: 12, memType: 'GDDR5 ECC', bandwidth: 288, bus: 384, tdp: 225, process: 28, pcie: pcie3,
    fp32: 8.64, fp64: 2.7, cc: '3.5', vk: '1.2', ecc: true,

    gaming: 12, ai: 8, use: ['FP64 compute', 'ECC VRAM'], wikiSeries: 'quadro', officialKey: 'quadro' }),
  g({ name: 'Quadro M4000', family: 'Quadro', segment: 'Workstation', generation: 'M', arch: 'Maxwell', archKey: 'maxwell', released: '2015-06-29', price: 1999,
    cuda: 1664, boost: 773, vram: 8, memType: 'GDDR5', bandwidth: 192.3, bus: 256, tdp: 120, process: 28, pcie: pcie3,
    fp32: 2.57, fp64: 0.08, cc: '5.2', vk: '1.3',

    gaming: 10, ai: 5, use: ['CAD / DCC'], wikiSeries: 'quadro', officialKey: 'quadro' }),
  g({ name: 'Quadro M5000', family: 'Quadro', segment: 'Workstation', generation: 'M', arch: 'Maxwell', archKey: 'maxwell', released: '2015-06-29', price: 2499,
    cuda: 2048, boost: 1038, vram: 8, memType: 'GDDR5 ECC', bandwidth: 211.6, bus: 256, tdp: 150, process: 28, pcie: pcie3,
    fp32: 4.25, fp64: 0.133, cc: '5.2', vk: '1.3', ecc: true,

    gaming: 13, ai: 6, use: ['CAD / DCC', 'ECC VRAM'], wikiSeries: 'quadro', officialKey: 'quadro' }),
  g({ name: 'Quadro M6000 24GB', family: 'Quadro', segment: 'Workstation', generation: 'M', arch: 'Maxwell', archKey: 'maxwell', released: '2016-03-05', price: 4999,
    cuda: 3072, boost: 1114, vram: 24, memType: 'GDDR5 ECC', bandwidth: 317.4, bus: 384, tdp: 250, process: 28, pcie: pcie3,
    fp32: 6.84, fp64: 0.214, cc: '5.2', vk: '1.3', ecc: true,

    gaming: 17, ai: 8, use: ['Large models (legacy)', 'ECC VRAM'], wikiSeries: 'quadro', officialKey: 'quadro' }),
  g({ name: 'Quadro P620', family: 'Quadro', segment: 'Workstation', generation: 'P', arch: 'Pascal', archKey: 'pascal', released: '2018-02-01', price: 199,
    cuda: 512, boost: 1354, vram: 2, memType: 'GDDR5', bandwidth: 80.1, bus: 128, tdp: 40, process: 16, pcie: pcie3,
    fp32: 1.39, fp64: 0.043, cc: '6.1', vk: '1.3',

    gaming: 6, ai: 2, use: ['CAD / DCC', 'Low-profile workstation'], wikiSeries: 'quadro', officialKey: 'quadro',
    note: 'GP107 workstation card. On Ubuntu/Linux, use the nvidia-driver-580 legacy branch — the newest driver branches do not support Pascal.' }),
  g({ name: 'Quadro P2000', family: 'Quadro', segment: 'Workstation', generation: 'P', arch: 'Pascal', archKey: 'pascal', released: '2017-02-06', price: 649,
    cuda: 1024, boost: 1480, vram: 5, memType: 'GDDR5', bandwidth: 140.2, bus: 160, tdp: 75, process: 16, pcie: pcie3,
    fp32: 3.03, fp64: 0.095, cc: '6.1', vk: '1.3',

    gaming: 11, ai: 5, use: ['CAD / DCC'], wikiSeries: 'quadro', officialKey: 'quadro' }),
  g({ name: 'Quadro P4000', family: 'Quadro', segment: 'Workstation', generation: 'P', arch: 'Pascal', archKey: 'pascal', released: '2017-02-06', price: 1199,
    cuda: 1792, boost: 1480, vram: 8, memType: 'GDDR5', bandwidth: 243.3, bus: 256, tdp: 105, process: 16, pcie: pcie3,
    fp32: 5.3, fp64: 0.166, cc: '6.1', vk: '1.3',

    gaming: 18, ai: 8, use: ['CAD / DCC', 'Video editing'], wikiSeries: 'quadro', officialKey: 'quadro' }),
  g({ name: 'Quadro P5000', family: 'Quadro', segment: 'Workstation', generation: 'P', arch: 'Pascal', archKey: 'pascal', released: '2016-10-01', price: 1999,
    cuda: 2560, boost: 1733, vram: 16, memType: 'GDDR5X', bandwidth: 288.5, bus: 256, tdp: 180, process: 16, pcie: pcie3,
    fp32: 8.87, fp64: 0.277, cc: '6.1', vk: '1.3',

    gaming: 24, ai: 10, use: ['Workstation', 'Video editing'], wikiSeries: 'quadro', officialKey: 'quadro' }),
  g({ name: 'Quadro P6000', family: 'Quadro', segment: 'Workstation', generation: 'P', arch: 'Pascal', archKey: 'pascal', released: '2016-10-01', price: 3499,
    cuda: 3840, boost: 1645, vram: 24, memType: 'GDDR5X', bandwidth: 432.8, bus: 384, tdp: 250, process: 16, pcie: pcie3,
    fp32: 12.63, fp64: 0.395, cc: '6.1', vk: '1.3',

    gaming: 30, ai: 13, use: ['Workstation', '24 GB VRAM'], wikiSeries: 'quadro', officialKey: 'quadro' }),
  g({ name: 'Quadro GP100', family: 'Quadro', segment: 'Workstation', generation: 'P', arch: 'Pascal', archKey: 'pascal', released: '2017-02-06', price: 5999,
    cuda: 3584, boost: 1442, vram: 16, memType: 'HBM2', bandwidth: 732.2, bus: 4096, tdp: 235, process: 16, pcie: pcie3,
    fp32: 10.34, fp64: 5.17, cc: '6.0', vk: '1.3', ecc: true,

    gaming: 20, ai: 30, use: ['HPC / FP64', 'HBM2'], wikiSeries: 'quadro', officialKey: 'quadro',
    note: 'Full-rate FP64 (1:2) and HBM2 — built for HPC, not gaming.' }),
  g({ name: 'Quadro GV100', family: 'Quadro', segment: 'Workstation', generation: 'V', arch: 'Volta', archKey: 'volta', released: '2018-03-27', price: 8999,
    cuda: 5120, tmu: 320, rt: 0, tensor: 640, tensorGen: '1st gen', boost: 1627, vram: 32, memType: 'HBM2', bandwidth: 868.4, bus: 4096, tdp: 250, process: 12, pcie: pcie3,
    fp32: 16.6, fp16: 33.2, fp64: 8.3, tensorTF: 26, cc: '7.0', vk: '1.3', ecc: true, nvlink: true,

    gaming: 24, ai: 40, use: ['HPC / FP64', 'AI research', 'NVLink'], wikiSeries: 'quadro', officialKey: 'quadro',
    note: 'Volta tensor cores + full-rate FP64; the workstation sibling of Titan V.' }),

  g({ name: 'NVIDIA T400', family: 'Quadro', segment: 'Workstation', generation: 'T', arch: 'Turing', archKey: 'turing', released: '2021-05-06', price: 149,
    cuda: 384, boost: 1425, vram: 4, memType: 'GDDR6', bandwidth: 80, bus: 64, tdp: 30, process: 12, pcie: pcie3,
    fp32: 1.09, fp64: 0.034, fp16: 2.19, cc: '7.5', vk: '1.3',
    dlss: 'No',
    gaming: 6, ai: 4, use: ['CAD entry', 'Multi-monitor'], wikiSeries: 'quadro', officialKey: 'quadro',
    note: 'Turing TU117 without RT/tensor cores; low-profile workstation card.' }),
  g({ name: 'NVIDIA T1000', family: 'Quadro', segment: 'Workstation', generation: 'T', arch: 'Turing', archKey: 'turing', released: '2021-05-06', price: 299,
    cuda: 896, boost: 1395, vram: 8, memType: 'GDDR6', bandwidth: 160, bus: 128, tdp: 50, process: 12, pcie: pcie3,
    fp32: 2.5, fp64: 0.078, fp16: 5, cc: '7.5', vk: '1.3',
    dlss: 'No',
    gaming: 9, ai: 6, use: ['CAD / DCC', 'Low-power workstation'], wikiSeries: 'quadro', officialKey: 'quadro' }),
  g({ name: 'Quadro RTX 4000', family: 'Quadro', segment: 'Workstation', generation: 'RTX (Turing)', arch: 'Turing', archKey: 'turing', released: '2018-11-13', price: 899,
    cuda: 2304, tmu: 288, rt: 36, tensor: 288, tensorGen: '2nd gen', boost: 1545, vram: 8, memType: 'GDDR6', bandwidth: 416, bus: 256, tdp: 160, process: 12, pcie: pcie3,
    fp32: 7.1, fp16: 14.2, fp64: 0.222, tensorTF: 57.6, cc: '7.5', vk: '1.3', rayTracing: true,
    dlss: 'DLSS 1 / 2 / 3 / 4 / 4.5 SR',
    gaming: 27, ai: 20, use: ['CAD / DCC', 'Ray tracing', 'VR'], wikiSeries: 'quadro', officialKey: 'quadroRtx' }),
  g({ name: 'Quadro RTX 5000', family: 'Quadro', segment: 'Workstation', generation: 'RTX (Turing)', arch: 'Turing', archKey: 'turing', released: '2018-11-13', price: 2299,
    cuda: 3072, tmu: 384, rt: 48, tensor: 384, tensorGen: '2nd gen', boost: 1815, vram: 16, memType: 'GDDR6 ECC', bandwidth: 448, bus: 256, tdp: 265, process: 12, pcie: pcie3,
    fp32: 11.2, fp16: 22.3, fp64: 0.35, tensorTF: 89.6, cc: '7.5', vk: '1.3', rayTracing: true, nvlink: true, ecc: true,
    dlss: 'DLSS 1 / 2 / 3 / 4 / 4.5 SR',
    gaming: 34, ai: 28, use: ['Workstation', 'NVLink', 'ECC VRAM'], wikiSeries: 'quadro', officialKey: 'quadroRtx' }),
  g({ name: 'Quadro RTX 6000', family: 'Quadro', segment: 'Workstation', generation: 'RTX (Turing)', arch: 'Turing', archKey: 'turing', released: '2018-11-13', price: 4499,
    cuda: 4608, tmu: 576, rt: 72, tensor: 576, tensorGen: '2nd gen', boost: 1770, vram: 24, memType: 'GDDR6 ECC', bandwidth: 672, bus: 384, tdp: 295, process: 12, pcie: pcie3,
    fp32: 16.3, fp16: 32.6, fp64: 0.51, tensorTF: 130.5, cc: '7.5', vk: '1.3', rayTracing: true, nvlink: true, ecc: true,
    dlss: 'DLSS 1 / 2 / 3 / 4 / 4.5 SR',
    gaming: 45, ai: 38, use: ['AI workstation', 'CAD / DCC', 'NVLink'], wikiSeries: 'quadro', officialKey: 'quadroRtx' }),
  g({ name: 'Quadro RTX 8000', family: 'Quadro', segment: 'Workstation', generation: 'RTX (Turing)', arch: 'Turing', archKey: 'turing', released: '2018-11-13', price: 5499,
    cuda: 4608, tmu: 576, rt: 72, tensor: 576, tensorGen: '2nd gen', boost: 1770, vram: 48, memType: 'GDDR6 ECC', bandwidth: 672, bus: 384, tdp: 295, process: 12, pcie: pcie3,
    fp32: 16.3, fp16: 32.6, fp64: 0.51, tensorTF: 130.5, cc: '7.5', vk: '1.3', rayTracing: true, nvlink: true, ecc: true,
    dlss: 'DLSS 1 / 2 / 3 / 4 / 4.5 SR',
    gaming: 45, ai: 38, use: ['48 GB VRAM', 'AI workstation', 'NVLink'], wikiSeries: 'quadro', officialKey: 'quadroRtx',
    note: '48 GB ECC VRAM; NVLink doubles the addressable pool to 96 GB.' }),

  g({ name: 'RTX A2000', family: 'RTX Workstation', segment: 'Workstation', generation: 'A (Ampere)', arch: 'Ampere', archKey: 'ampere', released: '2021-08-10', price: 999,
    cuda: 3328, tmu: 208, rt: 26, tensor: 104, tensorGen: '3rd gen', boost: 1200, vram: 6, memType: 'GDDR6 ECC', bandwidth: 288, bus: 192, tdp: 70, process: 8, pcie: pcie4,
    fp32: 7.99, fp16: 7.99, fp64: 0.25, tensorTF: 31.9, cc: '8.6', vk: '1.3', rayTracing: true, ecc: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR',
    gaming: 30, ai: 22, use: ['CAD / DCC', 'Single-slot workstation'], wikiSeries: 'quadro', officialKey: 'rtxA' }),
  g({ name: 'RTX A4000', family: 'RTX Workstation', segment: 'Workstation', generation: 'A (Ampere)', arch: 'Ampere', archKey: 'ampere', released: '2021-04-12', price: 1699,
    cuda: 6144, tmu: 384, rt: 48, tensor: 192, tensorGen: '3rd gen', boost: 1560, vram: 16, memType: 'GDDR6 ECC', bandwidth: 448, bus: 256, tdp: 140, process: 8, pcie: pcie4,
    fp32: 19.17, fp16: 19.17, fp64: 0.599, tensorTF: 76.7, cc: '8.6', vk: '1.3', rayTracing: true, ecc: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR',
    gaming: 48, ai: 30, use: ['Workstation', 'AI inference', 'ECC VRAM'], wikiSeries: 'quadro', officialKey: 'rtxA' }),
  g({ name: 'RTX A5000', family: 'RTX Workstation', segment: 'Workstation', generation: 'A (Ampere)', arch: 'Ampere', archKey: 'ampere', released: '2021-04-12', price: 2899,
    cuda: 8192, tmu: 512, rt: 64, tensor: 256, tensorGen: '3rd gen', boost: 1695, vram: 24, memType: 'GDDR6 ECC', bandwidth: 768, bus: 384, tdp: 230, process: 8, pcie: pcie4,
    fp32: 27.77, fp16: 27.77, fp64: 0.868, tensorTF: 111, cc: '8.6', vk: '1.3', rayTracing: true, nvlink: true, ecc: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR',
    gaming: 58, ai: 40, use: ['AI workstation', 'DCC', 'NVLink'], wikiSeries: 'quadro', officialKey: 'rtxA' }),
  g({ name: 'RTX A6000', family: 'RTX Workstation', segment: 'Workstation', generation: 'A (Ampere)', arch: 'Ampere', archKey: 'ampere', released: '2020-10-05', price: 4699,
    cuda: 10752, tmu: 672, rt: 84, tensor: 336, tensorGen: '3rd gen', boost: 1800, vram: 48, memType: 'GDDR6 ECC', bandwidth: 768, bus: 384, tdp: 300, process: 8, pcie: pcie4,
    fp32: 38.71, fp16: 38.71, fp64: 1.21, tensorTF: 154.8, cc: '8.6', vk: '1.3', rayTracing: true, nvlink: true, ecc: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR',
    gaming: 70, ai: 55, use: ['48 GB ECC VRAM', 'AI training', 'NVLink'], wikiSeries: 'quadro', officialKey: 'rtxA',
    note: '48 GB ECC and NVLink made this the go-to Ampere workstation AI card.' }),

  g({ name: 'RTX 2000 Ada Generation', family: 'RTX Workstation', segment: 'Workstation', generation: 'Ada', arch: 'Ada Lovelace', archKey: 'ada', released: '2024-02-12', price: 899,
    cuda: 2816, tmu: 176, rt: 22, tensor: 88, tensorGen: '4th gen', boost: 2130, vram: 16, memType: 'GDDR6 ECC', bandwidth: 224, bus: 128, tdp: 70, process: 5, pcie: pcie4,
    fp32: 12, fp16: 12, fp64: 0.187, tensorTF: 48, cc: '8.9', vk: '1.3', rayTracing: true, ecc: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR',
    gaming: 26, ai: 18, use: ['Low-profile workstation', 'CAD / DCC'], wikiSeries: 'quadro', officialKey: 'rtxAda' }),
  g({ name: 'RTX 4000 Ada Generation', family: 'RTX Workstation', segment: 'Workstation', generation: 'Ada', arch: 'Ada Lovelace', archKey: 'ada', released: '2023-08-09', price: 1699,
    cuda: 6144, tmu: 384, rt: 48, tensor: 192, tensorGen: '4th gen', boost: 2175, vram: 20, memType: 'GDDR6 ECC', bandwidth: 360, bus: 160, tdp: 130, process: 5, pcie: pcie4,
    fp32: 26.73, fp16: 26.73, fp64: 0.418, tensorTF: 106.9, cc: '8.9', vk: '1.3', rayTracing: true, ecc: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR',
    gaming: 48, ai: 33, use: ['Workstation', '20 GB ECC VRAM'], wikiSeries: 'quadro', officialKey: 'rtxAda' }),
  g({ name: 'RTX 5000 Ada Generation', family: 'RTX Workstation', segment: 'Workstation', generation: 'Ada', arch: 'Ada Lovelace', archKey: 'ada', released: '2023-08-09', price: 2899,
    cuda: 12800, tmu: 800, rt: 100, tensor: 400, tensorGen: '4th gen', boost: 2550, vram: 32, memType: 'GDDR6 ECC', bandwidth: 576, bus: 256, tdp: 250, process: 5, pcie: pcie4,
    fp32: 65.28, fp16: 65.28, fp64: 1.02, tensorTF: 261, cc: '8.9', vk: '1.3', rayTracing: true, ecc: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR',
    gaming: 78, ai: 60, use: ['AI workstation', 'Simulation', '32 GB ECC'], wikiSeries: 'quadro', officialKey: 'rtxAda' }),
  g({ name: 'RTX 6000 Ada Generation', family: 'RTX Workstation', segment: 'Workstation', generation: 'Ada', arch: 'Ada Lovelace', archKey: 'ada', released: '2022-12-03', price: 4999,
    cuda: 18176, tmu: 1136, rt: 142, tensor: 568, tensorGen: '4th gen', boost: 2505, vram: 48, memType: 'GDDR6 ECC', bandwidth: 960, bus: 384, tdp: 300, process: 5, pcie: pcie4,
    fp32: 91.06, fp16: 91.06, fp64: 1.42, tensorTF: 364.2, cc: '8.9', vk: '1.3', rayTracing: true, ecc: true,
    dlss: 'DLSS 2 / 3 / 4 / 4.5 SR',
    gaming: 95, ai: 85, use: ['AI training', '48 GB ECC VRAM', 'HPC'], wikiSeries: 'quadro', officialKey: 'rtxAda',
    note: 'The flagship Ada workstation card; nearly RTX 4090 compute with ECC memory.' }),
]

export const gpus = [...gtx, ...rtx, ...quadro]

export const families = ['All', 'GTX', 'RTX', 'Quadro', 'RTX Workstation']
export const generations = ['All', ...new Set(gpus.map((gpu) => gpu.generation))]
export const architectures = ['All', ...new Set(gpus.map((gpu) => gpu.arch))]

export function formatNumber(value, suffix = '') {
  if (value === null || value === undefined || value === '—' || value === '') return '—'
  if (typeof value === 'number') return value.toLocaleString('en-US') + suffix
  return value + suffix
}
