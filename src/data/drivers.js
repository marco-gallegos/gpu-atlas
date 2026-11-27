/**
 * Driver branches, support lifecycle and compatibility data.
 * Researched November 2026. Exact point releases change constantly — always
 * verify the current version on NVIDIA's official download pages (linked below).
 */

import { DRIVER_LINKS } from './gpus.js'

export const driverBranches = [
  {
    id: 'grd',
    name: 'GeForce Game Ready Driver',
    short: 'Game Ready',
    badge: 'Consumer · Gaming',
    color: 'green',
    audience: 'GeForce GTX 16 / RTX 20, 30, 40, 50 owners',
    cadence: 'Frequent releases (roughly monthly), often tied to major game launches.',
    focus: 'Day-one game optimisations, lowest-latency paths, DLSS / Reflex updates, broad display fixes.',
    versions: 'Modern 5xx–59x+ branches (latest GRD available on the download page).',
    pros: ['Fastest game-day fixes', 'DLSS / Reflex / Broadcast features', 'Frequent performance tuning'],
    cons: ['More frequent regressions than enterprise branches', 'No ISV certification'],
    url: DRIVER_LINKS.gameReady,
  },
  {
    id: 'studio',
    name: 'NVIDIA Studio Driver',
    short: 'Studio',
    badge: 'Consumer · Creators',
    color: 'cyan',
    audience: 'GeForce RTX creators: Adobe, DaVinci Resolve, Blender, Autodesk, OBS',
    cadence: 'Similar cadence to GRD but validated against creative applications.',
    focus: 'Stability and performance in creative apps; same core fixes as GRD, different validation set.',
    versions: 'Mirrors the current Game Ready feature branch, with Studio certification.',
    pros: ['ISV-tested creative workflows', 'Often better stability for long renders', 'Same ray tracing / NVENC fixes'],
    cons: ['May lag a hot game release', 'Not needed for pure gaming'],
    url: DRIVER_LINKS.studio,
  },
  {
    id: 'enterprise',
    name: 'NVIDIA RTX Enterprise Driver',
    short: 'RTX Enterprise',
    badge: 'Workstation · Certified',
    color: 'violet',
    audience: 'Quadro, Quadro RTX, NVIDIA RTX A / Ada workstation cards',
    cadence: 'Quarterly-ish releases with long validation cycles; long-term support branches available.',
    focus: 'ISV certification (AutoCAD, SolidWorks, Revit, Maya, CATIA), ECC reliability, Quadro/RTX feature parity, security updates.',
    versions: 'Dedicated enterprise branches (modern 5xx+ and maintained LTS branches).',
    pros: ['ISV-certified stability', 'Long support window for workstations', 'ECC / professional app validation'],
    cons: ['Slower to add consumer gaming features', 'Not a drop-in for GeForce cards'],
    url: DRIVER_LINKS.enterprise,
  },
  {
    id: 'legacy',
    name: 'Legacy Driver Branches',
    short: 'Legacy',
    badge: 'Older hardware',
    color: 'amber',
    audience: 'Fermi, Kepler, Maxwell, Pascal and Volta GeForce cards; older Quadro generations',
    cadence: 'Security/critical fixes only; no new features after transition.',
    focus: 'Keep older GPUs working with legacy APIs and applications.',
    versions: '342.xx (Fermi, discontinued) · 390.xx (Kepler, discontinued) · 580.xx (final GRD branch for Maxwell / Pascal / Volta; security updates only thereafter).',
    pros: ['Keeps classic hardware usable', 'Preserves old API behaviour'],
    cons: ['No modern CUDA / DLSS features', 'No new game optimisations', 'Eventually unsupported'],
    url: DRIVER_LINKS.legacy,
  },
]

/**
 * NVIDIA RTX Enterprise production branches observed in 2026. These are point
 * releases, not rolling versions — always confirm the newest build on NVIDIA's
 * enterprise driver pages before deploying.
 */
export const enterpriseBranchHistory = [
  { branch: 'R620', update: 'U3', version: '621.40', released: '2026-11-24', url: 'https://www.nvidia.com/en-us/drivers/details/288687/' },
  { branch: 'R595', update: 'U10', version: '597.30', released: '2026-10-22', url: 'https://www.nvidia.com/en-us/drivers/details/283798/' },
  { branch: 'R580', update: 'U12', version: '582.99', released: '2026-10-21', url: 'https://www.nvidia.com/en-us/drivers/details/282544/' },
  { branch: 'R570', update: 'U12', version: '573.96', released: '2026-01-08', url: DRIVER_LINKS.enterprise },
  { branch: 'R535', update: 'U21', version: '539.72', released: '2026-04-28', url: DRIVER_LINKS.enterprise },
]

export const supportTimeline = [
  { arch: 'Fermi', years: '2010–2016', status: 'Discontinued', branch: '342.xx', note: 'Compute capability 2.0/2.1; removed from modern CUDA and driver support.' },
  { arch: 'Kepler', years: '2012–2024', status: 'Discontinued', branch: '390.xx', note: 'Final legacy branch; current GRD no longer covers GK GPUs.' },
  { arch: 'Maxwell', years: '2014–2025', status: 'Legacy only', branch: '580.xx', note: 'GRD support ended in Dec 2025; branch 580 was the last to support Maxwell. Security updates continue to Oct 2028.' },
  { arch: 'Pascal', years: '2016–2025', status: 'Legacy only', branch: '580.xx', note: 'Branch 580 was the last GRD branch for GP100/GP102/GP104; sm_6.1 is still common in CUDA builds. Security updates to Oct 2028.' },
  { arch: 'Volta', years: '2017–present', status: 'Enterprise / legacy mix', branch: '580.xx / Enterprise', note: 'Titan V dropped from GRD after branch 580; GV100 workstation cards stay on RTX Enterprise branches.' },
  { arch: 'Turing', years: '2018–present', status: 'Supported', branch: 'GRD / Studio / Enterprise', note: 'First RT + tensor generation; DLSS 2.5-era feature set continues via current drivers.' },
  { arch: 'Ampere', years: '2020–present', status: 'Supported', branch: 'GRD / Studio / Enterprise', note: 'sm_8.0 (GA100) / sm_8.6 (GA10x); strong PyTorch / TensorFlow support.' },
  { arch: 'Ada Lovelace', years: '2022–present', status: 'Supported', branch: 'GRD / Studio / Enterprise', note: 'sm_8.9; DLSS 3 Frame Generation and AV1 dual encoders.' },
  { arch: 'Blackwell', years: '2025–present', status: 'Supported', branch: 'GRD / Studio', note: 'sm_10.0 / sm_12.0 depending on part; FP4 and FP8 tensor precision, DLSS 5.' },
]

export const computeCapability = [
  { cc: '2.0 / 2.1', arch: 'Fermi', examples: 'GTX 480, GTX 580, Quadro 4000', frameworks: 'Legacy CUDA 8/9 only', status: 'obsolete' },
  { cc: '3.0 / 3.5 / 3.7', arch: 'Kepler', examples: 'GTX 680, GTX 780 Ti, Quadro K6000', frameworks: 'CUDA ≤ 11.x (older builds)', status: 'obsolete' },
  { cc: '5.0 / 5.2 / 5.3', arch: 'Maxwell', examples: 'GTX 970, GTX 980 Ti, Quadro M6000', frameworks: 'CUDA 11.8 is the safe target; modern wheels may omit', status: 'legacy' },
  { cc: '6.0 / 6.1', arch: 'Pascal', examples: 'GTX 1080 Ti, Quadro P6000 (sm_6.1); Quadro GP100 is sm_6.0', frameworks: 'CUDA 12.x supports sm_60+; newer toolkits may drop these targets — check release notes', status: 'legacy' },
  { cc: '7.0', arch: 'Volta', examples: 'Titan V, Quadro GV100', frameworks: 'CUDA 12.x supported; excellent FP64', status: 'supported' },
  { cc: '7.5', arch: 'Turing', examples: 'RTX 2080 Ti, Quadro RTX 6000, T1000', frameworks: 'Full modern framework support', status: 'supported' },
  { cc: '8.0', arch: 'Ampere (datacenter)', examples: 'A100, A30', frameworks: 'BF16 + TF32; ideal for training', status: 'supported' },
  { cc: '8.6', arch: 'Ampere (consumer)', examples: 'RTX 3060, RTX 3090, RTX A6000', frameworks: 'BF16 via tensor cores; full modern support', status: 'supported' },
  { cc: '8.9', arch: 'Ada Lovelace', examples: 'RTX 4090, RTX 6000 Ada', frameworks: 'FP8 tensor support; full modern support', status: 'supported' },
  { cc: '10.0 / 12.0', arch: 'Blackwell', examples: 'RTX 5090, RTX 5080', frameworks: 'FP4 + FP8; needs latest CUDA toolkit / wheels', status: 'supported' },
]

export const precisionMatrix = [
  { arch: 'Fermi / Kepler / Maxwell / Pascal', fp32: 'Native', fp16: 'Emulated (slow)', bf16: '—', fp8: '—', fp4: '—', tensor: 'No tensor cores' },
  { arch: 'Volta', fp32: 'Native', fp16: 'Tensor', bf16: '—', fp8: '—', fp4: '—', tensor: '1st gen tensor cores' },
  { arch: 'Turing', fp32: 'Native', fp16: 'Tensor', bf16: '—', fp8: '—', fp4: '—', tensor: '2nd gen tensor cores' },
  { arch: 'Ampere', fp32: 'Native / TF32', fp16: 'Tensor', bf16: 'Tensor', fp8: '—', fp4: '—', tensor: '3rd gen tensor cores' },
  { arch: 'Ada Lovelace', fp32: 'Native / TF32', fp16: 'Tensor', bf16: 'Tensor', fp8: 'Tensor', fp4: '—', tensor: '4th gen tensor cores' },
  { arch: 'Blackwell', fp32: 'Native / TF32', fp16: 'Tensor', bf16: 'Tensor', fp8: 'Tensor', fp4: 'Tensor', tensor: '5th gen tensor cores' },
]

export const dlssMatrix = [
  { feature: 'DLSS 1 (CNN super resolution)', rtx20: true, rtx30: false, rtx40: false, rtx50: false, quadro: 'Turing RTX only' },
  { feature: 'DLSS 2 / 3 / 4 Super Resolution', rtx20: true, rtx30: true, rtx40: true, rtx50: true, quadro: 'App dependent' },
  { feature: 'DLSS 3 Frame Generation', rtx20: false, rtx30: false, rtx40: true, rtx50: true, quadro: 'Select RTX cards' },
  { feature: 'DLSS 4 Multi Frame Generation (2–4×)', rtx20: false, rtx30: false, rtx40: false, rtx50: true, quadro: 'No' },
  { feature: 'DLSS 4.5 Super Resolution', rtx20: true, rtx30: true, rtx40: true, rtx50: true, quadro: 'App dependent' },
  { feature: 'DLSS 4.5 Dynamic / 6× MFG', rtx20: false, rtx30: false, rtx40: false, rtx50: true, quadro: 'No' },
  { feature: 'DLSS 5 (3D-guided neural rendering)', rtx20: false, rtx30: false, rtx40: false, rtx50: true, quadro: 'No' },
]

export const compatibilityNotes = [
  {
    title: 'RTX is not just “a faster GTX”',
    text: 'Only RTX-branded cards have dedicated RT cores and tensor cores. GTX 16-series cards share Turing silicon but deliberately omit both — they cannot do hardware ray tracing or DLSS. This is the single biggest compatibility split in the lineup.',
    icon: 'rt',
  },
  {
    title: 'Driver branches are hardware-gated',
    text: 'GeForce Game Ready / Studio drivers cover Turing and newer GeForce GPUs. Maxwell, Pascal and Volta left the current branch after 580.xx (security updates only to Oct 2028); Kepler sits on 390.xx and Fermi on 342.xx. Workstation cards use a separate NVIDIA RTX Enterprise branch with ISV certification.',
    icon: 'driver',
  },
  {
    title: 'CUDA compute capability decides AI framework support',
    text: 'PyTorch and TensorFlow wheels are compiled for specific compute capabilities (sm_XX). Pascal sm_6.1 remains broadly supported; Maxwell needs older CUDA 11.x builds; Blackwell sm_10/12 needs the newest toolkits. Always check developer.nvidia.com/cuda-gpus before buying for ML.',
    icon: 'cuda',
  },
  {
    title: 'VRAM matters more than raw FLOPS for local AI',
    text: 'A 24 GB RTX 3090 can load models that a faster 8 GB / 12 GB card cannot fit at all. ECC memory on Quadro / RTX workstation cards adds reliability for long jobs, but does not increase raw throughput.',
    icon: 'vram',
  },
  {
    title: 'Power and connectors changed with Ada / Blackwell',
    text: 'RTX 40 introduced the 12VHPWR connector (rated 600 W), revised as 12V-2×6 on RTX 50. Seat the connector fully and avoid sharp bends — the 5090 can draw 575 W, so PSU headroom matters.',
    icon: 'power',
  },
]

export const referenceLinks = [
  { title: 'NVIDIA GeForce Drivers', desc: 'Latest Game Ready drivers for GeForce GPUs', url: DRIVER_LINKS.gameReady, group: 'Drivers' },
  { title: 'NVIDIA Studio Drivers', desc: 'Creator-certified driver downloads', url: DRIVER_LINKS.studio, group: 'Drivers' },
  { title: 'NVIDIA RTX Enterprise Drivers', desc: 'Certified workstation / Quadro drivers', url: DRIVER_LINKS.enterprise, group: 'Drivers' },
  { title: 'Legacy driver search', desc: 'Find archived drivers for older GPUs', url: DRIVER_LINKS.legacy, group: 'Drivers' },
  { title: 'CUDA GPUs list', desc: 'Official compute capability table (sm_XX)', url: DRIVER_LINKS.cudaGpus, group: 'Development' },
  { title: 'CUDA Toolkit downloads', desc: 'Toolkits for each CUDA version', url: DRIVER_LINKS.cudaToolkit, group: 'Development' },
  { title: 'CUDA release notes', desc: 'GPU / driver minimum versions per CUDA release', url: DRIVER_LINKS.cudaReleaseNotes, group: 'Development' },
  { title: 'PyTorch install guide', desc: 'Choose the right CUDA build for your GPU', url: DRIVER_LINKS.pytorch, group: 'Development' },
  { title: 'TensorFlow GPU setup', desc: 'Official GPU support and version matrix', url: DRIVER_LINKS.tensorflow, group: 'Development' },
  { title: 'NVIDIA DLSS', desc: 'Feature support and game list', url: DRIVER_LINKS.dlss, group: 'Technologies' },
  { title: 'NVIDIA RTX technology', desc: 'Ray tracing, Reflex and Broadcast', url: DRIVER_LINKS.rt, group: 'Technologies' },
  { title: 'NVLink for workstations', desc: 'Bridging and memory pooling on RTX / Quadro', url: DRIVER_LINKS.nvlink, group: 'Technologies' },
]

export const methodology = [
  'Hardware specifications were cross-checked against NVIDIA product pages and the published specification tables for each GeForce and Quadro generation (see per-card source links).',
  'Gaming index is a curated relative raster-performance guide at 1440p Ultra, normalised so RTX 4090 = 100. It does not include DLSS frame generation.',
  'AI index is a curated relative-throughput guide normalised so RTX 5090 = 100. It weights tensor-core generation, FP16/BF16/FP8/FP4 support, raw FP32 throughput and VRAM capacity — it is not a single benchmark.',
  'Real-world FPS and training time depend on the game, engine, model, batch size, CPU, driver version and cooling. Use the indices for comparison, not as absolute predictions.',
  'Driver and compatibility information reflects the state of NVIDIA branches in late 2026: GRD support for Maxwell, Pascal and Volta ended after branch 580, with security updates scheduled through October 2028. Exact version numbers change frequently — follow the official links for the latest release.',
]
