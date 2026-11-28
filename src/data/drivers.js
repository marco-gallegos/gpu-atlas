/**
 * Driver branches, lifecycle/cutovers, per-GPU branch mapping and compatibility data.
 *
 * Snapshot: 2026-11-27. Every row carries source IDs resolved in
 * `driverSources.js`, plus source type/date/confidence metadata. Point releases
 * change constantly, so exact "current" versions are dated snapshot values,
 * not evergreen promises.
 */

import { DRIVER_LINKS } from './gpus.js'
import { sourceById, sourceLink } from './driverSources.js'

export { driverSources, sourceById, sourceLink, SOURCE_TYPES, CONFIDENCE } from './driverSources.js'

export const datasetVersion = '2026-11-27'

const prov = (sources, confidence = 'high', note) => ({
  sources,
  sourceTypes: [...new Set(sources.map((id) => sourceById[id]?.type).filter(Boolean))],
  sourceDates: sources.map((id) => sourceById[id]?.date).filter(Boolean),
  confidence,
  ...(note ? { provenanceNote: note } : {}),
})

/** Resolve a row's source IDs into display-ready provenance entries. */
export function sourcesFor(row) {
  return (row?.sources || [])
    .map((id) => {
      const source = sourceById[id]
      if (!source) return null
      return {
        id,
        short: source.short,
        url: sourceLink(source),
        type: source.type,
        date: source.date || '—',
        confidence: source.confidence,
        note: source.note,
      }
    })
    .filter(Boolean)
}

export const driverBranches = [
  {
    id: 'grd',
    name: 'GeForce Game Ready Driver',
    short: 'Game Ready',
    badge: 'Consumer · Gaming',
    color: 'green',
    audience: 'GeForce GTX 16 / RTX 20, 30, 40, 50 and RTX Spark owners',
    cadence: 'Frequent releases, roughly monthly, often tied to major game launches.',
    focus: 'Day-one game optimisations, Reflex / DLSS paths, broad display fixes. Current snapshot: 621.40 WHQL (2026-11-23).',
    current: '621.40 WHQL',
    currentDate: '2026-11-23',
    versions: 'R621 current; hotfix 621.35 on the same branch.',
    lifecycle: 'Current feature branch for Turing and newer GeForce GPUs.',
    pros: ['Fastest game-day fixes', 'DLSS / Reflex / Broadcast features', 'Frequent performance tuning'],
    cons: ['More frequent regressions than enterprise branches', 'No ISV certification'],
    url: DRIVER_LINKS.gameReady,
    ...prov(['grd62140', 'hotfix62135', 'driverDefinitions']),
  },
  {
    id: 'studio',
    name: 'NVIDIA Studio Driver',
    short: 'Studio',
    badge: 'Consumer · Creators',
    color: 'cyan',
    audience: 'GeForce RTX creators: Adobe, DaVinci Resolve, Blender, Autodesk, OBS',
    cadence: 'Similar cadence to GRD, validated against creative applications.',
    focus: 'Stability and performance in creative apps; same core fixes as GRD, different validation set. Mirrors the 621.x feature branch in this snapshot.',
    current: '621.x (Studio-certified)',
    currentDate: '2026-11-23',
    versions: 'Mirrors the current Game Ready feature branch.',
    lifecycle: 'Current feature branch for creator workflows.',
    pros: ['ISV-tested creative workflows', 'Often better stability for long renders', 'Same ray tracing / NVENC fixes'],
    cons: ['May lag a hot game release', 'Not needed for pure gaming'],
    url: DRIVER_LINKS.studio,
    ...prov(['studioDefinition', 'driverDefinitions'], 'medium'),
  },
  {
    id: 'enterprise',
    name: 'NVIDIA RTX Enterprise Driver',
    short: 'RTX Enterprise',
    badge: 'Workstation · Certified',
    color: 'violet',
    audience: 'Quadro RTX, NVIDIA RTX A / Ada / Blackwell workstation cards',
    cadence: 'Quarterly-ish releases with long validation cycles; LTS branches available.',
    focus: 'ISV certification (AutoCAD, SolidWorks, Revit, Maya, CATIA), ECC reliability, workstation feature parity.',
    current: 'R620 · 621.40',
    currentDate: '2026-11-24',
    versions: 'R620 621.14 (2026-11-04) → 621.24 (2026-11-18) → 621.40 (2026-11-24).',
    lifecycle: 'Current production branch; older R595/R580 branches remain for validated deployments.',
    pros: ['ISV-certified stability', 'Long support window for workstations', 'ECC / professional app validation'],
    cons: ['Slower to add consumer gaming features', 'Not a drop-in for GeForce cards'],
    url: DRIVER_LINKS.enterprise,
    ...prov(['enterpriseHistory', 'driverDefinitions']),
  },
  {
    id: 'dataCenter',
    name: 'Data Center GPU Drivers',
    short: 'Data Center',
    badge: 'Datacenter · CUDA',
    color: 'violet',
    audience: 'Tesla / Hopper / Blackwell data center GPUs and vGPU deployments',
    cadence: 'Three branch types: New Feature Branch, Production Branch, Long Term Support Branch.',
    focus: 'CUDA/Tesla lifecycle management. R620 LTSB is current; Linux 620.70.06 and Windows 621.14 shipped 2026-11-04.',
    current: 'R620 LTSB · Linux 620.70.06 / Windows 621.14',
    currentDate: '2026-11-04',
    versions: 'R580 LTSB (EOL 2028-06), R595 PB (EOL 2027-03), R620 LTSB (EOL 2029-09).',
    lifecycle: 'NFB ≥ every 3 months/no fixed support; PB twice yearly/1 year; LTSB ≥ once per architecture/3 years.',
    pros: ['Predictable lifecycle', 'Quarterly or as-needed bug/security updates', 'CUDA 13 support without forward-compatibility package'],
    cons: ['Slower feature cadence than consumer branches', 'Windows graphics APIs require vGPU'],
    url: 'https://docs.nvidia.com/datacenter/tesla/drivers/driver-lifecycle.html',
    ...prov(['dcLifecycle', 'dcMatrix', 'dcR620']),
  },
  {
    id: 'hotfix',
    name: 'GeForce Hotfix Driver',
    short: 'Hotfix',
    badge: 'Targeted fix',
    color: 'amber',
    audience: 'Users hitting a specific, reproduced regression',
    cadence: 'As needed, between WHQL releases.',
    focus: 'Narrow bug fix without a full branch release. Current snapshot: 621.35, fixing excessive writes to nvlog.nvlgstg [7116722].',
    current: '621.35',
    currentDate: '2026-11-24',
    versions: 'Branch-adjacent hotfix; not a separate long-lived branch.',
    lifecycle: 'Superseded by the next WHQL driver.',
    pros: ['Fast targeted fix', 'Minimal change surface'],
    cons: ['Not WHQL coverage in the usual cadence', 'Should be avoided unless the bug affects you'],
    url: 'https://nvidia.custhelp.com/app/answers/detail/a_id/5940/~/geforce-hotfix-display-driver-version-621.35',
    ...prov(['hotfix62135']),
  },
  {
    id: 'legacy',
    name: 'Legacy Driver Branches',
    short: 'Legacy',
    badge: 'Older hardware',
    color: 'amber',
    audience: 'Fermi, Kepler, Maxwell, Pascal and Volta GeForce/Quadro GPUs',
    cadence: 'Security/critical fixes only after the feature-branch cutover.',
    focus: 'Fermi → R390, Kepler → R470, Maxwell/Pascal/Volta → R580. Tesla-era Quadro FX → R340.',
    current: 'R580 / R470 / R390 / R340',
    currentDate: '2026-11-27',
    versions: 'R580 581.80 GRD (2025-11-04) / 582.99 RTX Enterprise (2026-10-21); R470 475.14 (2024-07-09); R390 392.68 Quadro (2021-10-26).',
    lifecycle: 'Maxwell/Pascal/Volta security updates through 2028-10; Kepler security ended 2024-09; Fermi ended 2019-01.',
    pros: ['Keeps classic hardware usable', 'Preserves old API behaviour'],
    cons: ['No modern CUDA / DLSS features', 'No new game optimisations', 'Eventually unsupported'],
    url: DRIVER_LINKS.legacy,
    ...prov(['legacyMaxwellPascalVolta', 'legacyLinux3142', 'enterpriseHistory', 'driverLookupApi'], 'high'),
  },
]

/**
 * Linux / Ubuntu guidance. The headline case is Pascal workstation cards such
 * as the Quadro P620: NVIDIA ends Linux Pascal support at 580.*, so a "latest"
 * Ubuntu package (590/595/610/615/620) cannot drive GP107 hardware.
 */
export const linuxUbuntuDrivers = [
  {
    id: 'ubuntuCurrent',
    name: 'Current Ubuntu NVIDIA packages',
    short: 'Ubuntu current',
    badge: 'Ubuntu · Default',
    badgeTone: 'current',
    color: 'green',
    audience: 'Ubuntu desktop users with Turing and newer NVIDIA GPUs',
    cadence: 'Ubuntu archive updates when Canonical packages a new NVIDIA branch.',
    focus: 'Default apt / ubuntu-drivers / Additional Drivers path. Not compatible with Pascal Quadro.',
    current: 'nvidia-driver-590 / 595 / 610 / 615 offered by apt',
    currentDate: '2026-11-27',
    versions: 'Upstream Linux archive is at 620.73.04; Ubuntu also lists older -470 and -570 packages.',
    lifecycle: 'Pascal is not covered by these branches; Linux Pascal support ends at 580.*.',
    pros: ['Signed prebuilt modules', 'Secure Boot-friendly', 'Best for Turing and newer'],
    cons: ['No Quadro P620 support', 'Newer branch cannot be forced onto GP107'],
    url: 'https://documentation.ubuntu.com/desktop/en/latest/how-to/graphics/install-nvidia-drivers/',
    ...prov(
      ['ubuntuInstall', 'ubuntuPkg580', 'legacyLinux3142', 'nvLinuxLatestTxt'],
      'high',
      'Snapshot: newest upstream Linux branch is 620.73.04; Ubuntu lists newer branches, but NVIDIA ends Linux Pascal at 580.*.'
    ),
  },
  {
    id: 'ubuntu580Legacy',
    name: 'Ubuntu 580 legacy driver for Pascal Quadro',
    short: 'Ubuntu R580',
    badge: 'Ubuntu · Pascal legacy',
    badgeTone: 'legacy',
    color: 'amber',
    audience: 'Quadro P620 / P2000 / P4000 and other Maxwell, Pascal and Volta workstation GPUs',
    cadence: 'Fixed legacy branch; 580.178.04 packaged for jammy/noble/resolute at snapshot.',
    focus: 'Pin to nvidia-driver-580; purge conflicting NVIDIA packages first; do not mix .run and apt installs.',
    current: 'nvidia-driver-580 · 580.178.04-0ubuntu0.24.04.1 (noble)',
    currentDate: '2026-11-27',
    versions: 'Upstream R580 archive: 580.196.07 (2026-10-07); P620 device IDs 1CB6 / 1CBD.',
    lifecycle: 'Last Linux branch for GPxxx Pascal per NVIDIA ID 3142; kernel/X-server and critical fixes only.',
    pros: ['Only supported Linux branch for P620', 'Available from Ubuntu archive', 'Works with Secure Boot signed modules'],
    cons: ['No new features', 'Ubuntu package lags upstream point release', 'Will transition when the branch retires'],
    url: 'https://packages.ubuntu.com/noble/nvidia-driver-580',
    ...prov(
      ['ubuntuPkg580', 'legacyLinux3142', 'legacyQuadroMpv', 'nvLinux580Readme', 'cudaInstallLinux', 'ubuntuInstall'],
      'high',
      'Ubuntu package is 580.178.04; NVIDIA README confirms P620 in 580.196.07; CUDA guide recommends distro packages and removing conflicting installs.'
    ),
  },
  {
    id: 'ubuntuDkmsSecureBoot',
    name: 'Ubuntu DKMS / Secure Boot recovery',
    short: 'Ubuntu DKMS/MOK',
    badge: 'Ubuntu · Recovery',
    badgeTone: 'discontinued',
    color: 'red',
    audience: 'Custom kernels or systems where prebuilt 580 modules are unavailable',
    cadence: 'Only when needed; rebuilds against the running kernel.',
    focus: 'Install linux-headers plus nvidia-dkms-580, enroll MOK, purge old branches first and avoid third-party .run installers.',
    current: 'sudo ubuntu-drivers install --include-dkms',
    currentDate: '2026-11-27',
    versions: 'Canonical warning: DKMS modules are not signed with Canonical’s key and do not support Secure Boot without own-key enrollment.',
    lifecycle: 'Fallback path, not default; use prebuilt signed modules when available.',
    pros: ['Works on custom kernels', 'Can recover from version mismatch'],
    cons: ['MOK enrollment required', 'Can break Secure Boot', 'More maintenance after kernel upgrades'],
    url: 'https://documentation.ubuntu.com/desktop/en/latest/how-to/graphics/build-your-own-nvidia-modules-using-the-dkms-package/',
    ...prov(
      ['ubuntuDkms', 'ubuntuTroubleshoot', 'ubuntuInstall', 'nvLinux580CommonProblems'],
      'high',
      'Troubleshoot doc covers API mismatch and nouveau blacklisting; NVIDIA README warns about unsigned kernel modules with UEFI Secure Boot.'
    ),
  },
]

export const linuxUbuntuSteps = [
  {
    title: 'Pin the last supported branch',
    text: 'Use Ubuntu packages / ubuntu-drivers rather than an NVIDIA .run installer. For a P620 or any Pascal workstation card, request branch 580.',
    cmd: 'sudo ubuntu-drivers install nvidia:580',
    ...prov(['ubuntuInstall', 'ubuntuPkg580', 'legacyLinux3142']),
  },
  {
    title: 'Purge a conflicting newer branch',
    text: 'If 590/595/610/615 is already installed, remove that branch before switching. Replace 615 with the branch actually installed; Canonical documents the same purge pattern.',
    cmd: "sudo apt --purge remove '*nvidia*615*'",
    ...prov(['ubuntuInstall', 'ubuntuDkms', 'cudaInstallLinux']),
  },
  {
    title: 'Custom-kernel fallback only',
    text: 'When prebuilt signed 580 modules are unavailable, install DKMS headers and enroll the MOK at reboot. Canonical does not recommend DKMS on standard kernels.',
    cmd: 'sudo apt install nvidia-dkms-580 linux-headers-$(uname -r)',
    ...prov(['ubuntuDkms', 'nvLinux580CommonProblems']),
  },
  {
    title: 'Verify after reboot',
    text: 'Confirm the GPU appears on driver 580.x. If NVML reports a driver/library version mismatch, reboot to load the new kernel module.',
    cmd: 'nvidia-smi',
    ...prov(['ubuntuTroubleshoot', 'nvLinux580Readme']),
  },
]

export const currentReleases = [
  { track: 'GeForce Game Ready / Studio', version: '621.40 WHQL', date: '2026-11-23', note: 'Warhammer 40,000: Dawn of War 4 GRD article.', ...prov(['grd62140']) },
  { track: 'GeForce Hotfix', version: '621.35', date: '2026-11-24', note: 'nvlog.nvlgstg excessive-write fix.', ...prov(['hotfix62135']) },
  { track: 'RTX Enterprise', version: '621.40', date: '2026-11-24', note: 'Latest R620 release in NVIDIA branch history.', ...prov(['enterpriseHistory']) },
  { track: 'Data Center Linux', version: '620.70.06', date: '2026-11-04', note: 'R620 LTSB.', ...prov(['dcR620']) },
  { track: 'Data Center Windows', version: '621.14', date: '2026-11-04', note: 'R620 LTSB; graphics APIs require vGPU.', ...prov(['dcR620']) },
]

export const branchHistory = [
  { branch: 'R620', first: 'Linux 620.70.06 / Windows 621.14', latest: '621.40', latestDate: '2026-11-24', lifecycle: 'LTSB · EOL 2029-09', role: 'Current RTX Enterprise + data center', ...prov(['enterpriseHistory', 'dcMatrix']) },
  { branch: 'R595', first: '595.71', latest: '597.30', latestDate: '2026', lifecycle: 'PB · EOL 2027-03', role: 'Prior production branch', ...prov(['enterpriseHistory', 'dcMatrix']) },
  { branch: 'R580', first: '580.88', latest: '582.99', latestDate: '2026-10-21', lifecycle: 'LTSB · EOL 2028-06', role: 'Last branch for Maxwell/Pascal/Volta; Ada/Ampere enterprise', ...prov(['enterpriseHistory', 'dcMatrix', 'legacyQuadroMpv']) },
  { branch: 'R570', first: '572.16', latest: '573.96', latestDate: '2025', lifecycle: 'Superseded', role: 'Prior enterprise branch', ...prov(['enterpriseHistory']) },
  { branch: 'R550', first: '551.23', latest: '553.62', latestDate: '2024', lifecycle: 'Superseded', role: 'Prior enterprise branch', ...prov(['enterpriseHistory']) },
  { branch: 'R535', first: '535.104', latest: '539.72', latestDate: '2026-04-28', lifecycle: 'Superseded', role: 'Long-lived Ada launch branch', ...prov(['enterpriseHistory']) },
  { branch: 'R470', first: '470.x', latest: '475.14', latestDate: '2024-07-09', lifecycle: 'Legacy · security ended 2024-09', role: 'Kepler desktop / Quadro', ...prov(['enterpriseHistory', 'legacyKeplerDesktop']) },
  { branch: 'R390', first: '390.x', latest: '392.68', latestDate: '2021-10-26', lifecycle: 'Discontinued', role: 'Fermi Quadro; Fermi GeForce consumer lookup ends at 391.35 (2018-03-27)', ...prov(['enterpriseHistory', 'driverLookupApi', 'legacyFermi']) },
]

/** Point releases exposed in the UI; the branchHistory rows above are the lifecycle summary. */
export const enterpriseBranchHistory = [
  { branch: 'R620', update: 'U1', version: '621.14', released: '2026-11-04', url: 'https://www.nvidia.com/en-us/drivers/details/283970/', ...prov(['enterpriseHistory', 'dcR620']) },
  { branch: 'R620', update: 'U2', version: '621.24', released: '2026-11-18', url: 'https://www.nvidia.com/en-us/drivers/details/285521/', ...prov(['enterpriseHistory']) },
  { branch: 'R620', update: 'U3', version: '621.40', released: '2026-11-24', url: 'https://www.nvidia.com/en-us/drivers/details/288687/', ...prov(['enterpriseHistory', 'grd62140']) },
  { branch: 'R595', update: 'U10', version: '597.30', released: '2026-10-22', url: 'https://www.nvidia.com/en-us/drivers/details/283798/', ...prov(['enterpriseHistory']) },
  { branch: 'R580', update: 'U12', version: '582.99', released: '2026-10-21', url: 'https://www.nvidia.com/en-us/drivers/details/282544/', ...prov(['enterpriseHistory', 'legacyQuadroMpv']) },
  { branch: 'R570', update: 'U12', version: '573.96', released: '2026-01-08', url: sourceById.enterpriseHistory.url, ...prov(['enterpriseHistory']) },
  { branch: 'R535', update: 'U21', version: '539.72', released: '2026-04-28', url: sourceById.enterpriseHistory.url, ...prov(['enterpriseHistory']) },
  { branch: 'R470', update: 'Final', version: '475.14', released: '2024-07-09', url: sourceById.enterpriseHistory.url, ...prov(['enterpriseHistory', 'legacyKeplerDesktop']) },
  { branch: 'R390', update: 'Final', version: '392.68', released: '2021-10-26', url: sourceById.enterpriseHistory.url, ...prov(['enterpriseHistory', 'legacyFermi']) },
]

export const dataCenterBranches = [
  { branch: 'NFB', name: 'New Feature Branch', cadence: 'At least every 3 months', support: 'No support-duration commitment', update: 'As released', use: 'Earliest access to new CUDA features', ...prov(['dcLifecycle']) },
  { branch: 'PB', name: 'Production Branch', cadence: 'Twice yearly', support: '1 year from branch date', update: 'Quarterly or as-needed bug/security', use: 'Production with predictable upgrades', ...prov(['dcLifecycle']) },
  { branch: 'LTSB', name: 'Long Term Support Branch', cadence: 'At least once per architecture', support: '3 years from branch date', update: 'Quarterly or as-needed bug/security', use: 'Validated long-lived deployments', ...prov(['dcLifecycle']) },
]

export const dataCenterMatrix = [
  { branch: 'R580', kind: 'LTSB', eol: '2028-06', cuda: 'CUDA 13 supported', forwardCompat: 'Not required', ...prov(['dcMatrix']) },
  { branch: 'R595', kind: 'PB', eol: '2027-03', cuda: 'CUDA 13 supported', forwardCompat: 'Not required', ...prov(['dcMatrix']) },
  { branch: 'R620', kind: 'LTSB', eol: '2029-09', cuda: 'CUDA 13 supported', forwardCompat: 'Not required', ...prov(['dcMatrix']) },
]

export const dataCenterApiSupport = {
  apis: ['OpenGL 4.6', 'Vulkan 1.3', 'DirectX 11', 'DirectX 12 (Windows 10)', 'OpenCL 3.0'],
  caveat: 'Windows graphics APIs require vGPU on R620.',
  ...prov(['dcR620']),
}

export const legacyCutovers = [
  {
    arch: 'Tesla (Quadro FX)',
    consumer: '—',
    workstation: 'R340 · final 340.108',
    dataCenter: '—',
    lastCuda: 'CUDA 6.5 era / CC 1.x',
    securityUntil: 'Ended',
    note: '304.* final 304.137; 340.* final 340.108.',
    ...prov(['legacyLinux3142']),
  },
  {
    arch: 'Fermi',
    consumer: 'R390 · 391.35 WHQL (2018-03-27)',
    workstation: 'R390 · 392.68 (2021-10-26)',
    dataCenter: 'R390',
    lastCuda: 'CUDA 8.0',
    securityUntil: '2019-01',
    note: 'CC 2.x removed from modern CUDA; final consumer lookup version is 391.35.',
    ...prov(['enterpriseHistory', 'driverLookupApi', 'legacyFermi', 'dcArchMatrix']),
  },
  {
    arch: 'Kepler',
    consumer: 'R470 · 475.14 security update (2024-07-09)',
    workstation: 'R470 · 475.14',
    dataCenter: 'CC 3.5/3.7 last CUDA 11.x; CC 3.0/3.2 last CUDA 10.2',
    lastCuda: '11.x (3.5/3.7) · 10.2 (3.0/3.2)',
    securityUntil: '2024-09',
    note: 'Desktop Kepler and Windows 7/8/8.1 security updates both ended 2024-09.',
    ...prov(['enterpriseHistory', 'legacyKeplerDesktop', 'legacyWin7', 'dcArchMatrix']),
  },
  {
    arch: 'Maxwell / Pascal / Volta',
    consumer: 'R580 · 581.80 WHQL (2025-11-04); GRD feature support ended 2025-11',
    workstation: 'R580 · 582.99 (2026-10-21); 1 year full support after transition',
    dataCenter: 'R580 LTSB · EOL 2028-06',
    lastCuda: 'CUDA 12.x',
    securityUntil: '2028-10 (consumer critical security)',
    note: 'Public GeForce lookup still lists the older R470 GRD/Studio builds (472.12/472.84); the R580 581.80 record is the final feature GRD.',
    ...prov(['legacyMaxwellPascalVolta', 'legacyQuadroMpv', 'driver58180', 'driverLookupApi', 'dcArchMatrix', 'dcMatrix']),
  },
]

export const perGpuBranchMap = [
  { gpuSeries: 'GeForce 400 / 500 (Fermi)', branch: 'R390', finalVersion: '391.35', date: '2018-03-27', status: 'discontinued', ...prov(['driverLookupApi', 'legacyFermi']) },
  { gpuSeries: 'GeForce 600 / 700 (Kepler, except Maxwell 750/750 Ti)', branch: 'R470', finalVersion: '475.14', date: '2024-07-09', status: 'discontinued', ...prov(['driverLookupApi', 'legacyKeplerDesktop']) },
  { gpuSeries: 'GeForce 700 Maxwell / 900 / GTX 10 / Titan Xp / Titan V', branch: 'R580', finalVersion: '581.80', date: '2025-11-04', status: 'legacy', ...prov(['legacyMaxwellPascalVolta', 'driver58180']) },
  { gpuSeries: 'GeForce GTX 16 / RTX 20 / 30 / 40 / 50', branch: 'Current GRD / Studio', finalVersion: '621.40 WHQL', date: '2026-11-23', status: 'supported', ...prov(['grd62140']) },
  { gpuSeries: 'Quadro FX (Tesla)', branch: 'R340', finalVersion: '340.108', date: '—', status: 'discontinued', ...prov(['legacyLinux3142']) },
  { gpuSeries: 'Quadro Fermi / Kepler', branch: 'R390 / R470', finalVersion: '392.68 / 475.14', date: '2021-10-26 / 2024-07-09', status: 'discontinued', ...prov(['enterpriseHistory']) },
  { gpuSeries: 'Quadro Maxwell / Pascal / Volta workstation', branch: 'R580 RTX Enterprise', finalVersion: '582.99', date: '2026-10-21', status: 'legacy', ...prov(['enterpriseHistory', 'legacyQuadroMpv']) },
  { gpuSeries: 'Quadro RTX / RTX A / RTX Ada / RTX PRO Blackwell', branch: 'R620 RTX Enterprise', finalVersion: '621.40', date: '2026-11-24', status: 'supported', ...prov(['enterpriseHistory']) },
]

export const supportTimeline = [
  { arch: 'Tesla', years: '2008–2016', status: 'Discontinued', branch: 'R340 / 340.108', note: 'CC 1.x; removed from modern CUDA and driver support.', ...prov(['legacyLinux3142']) },
  { arch: 'Fermi', years: '2010–2019', status: 'Discontinued', branch: 'R390 · 391.35 / 392.68', note: 'Last CUDA 8.0; security support ended January 2019.', ...prov(['legacyFermi', 'enterpriseHistory', 'driverLookupApi', 'dcArchMatrix']) },
  { arch: 'Kepler', years: '2012–2024', status: 'Discontinued', branch: 'R470 · 475.14', note: 'Security support ended September 2024; CC 3.5/3.7 last CUDA 11.x.', ...prov(['legacyKeplerDesktop', 'enterpriseHistory', 'dcArchMatrix']) },
  { arch: 'Maxwell / Pascal', years: '2014–2025 (GRD)', status: 'Legacy', branch: 'R580 · 581.80', note: 'Feature GRD ended November 2025; critical security updates through October 2028.', ...prov(['legacyMaxwellPascalVolta', 'driver58180', 'dcArchMatrix']) },
  { arch: 'Volta', years: '2017–2025 (GRD)', status: 'Legacy', branch: 'R580 · 581.80 / 582.99', note: 'Consumer last feature GRD 581.80; workstation RTX Enterprise last R580.', ...prov(['legacyMaxwellPascalVolta', 'legacyQuadroMpv', 'enterpriseHistory']) },
  { arch: 'Turing', years: '2018–present', status: 'Supported', branch: 'GRD / Studio / RTX Enterprise', note: 'First RT + tensor consumer generation; DLSS SR continues via current branches.', ...prov(['driverDefinitions', 'vulkan', 'dlssDev']) },
  { arch: 'Ampere', years: '2020–present', status: 'Supported', branch: 'GRD / Studio / RTX Enterprise', note: 'sm_8.0 (GA100) / sm_8.6 (GA10x); BF16 + TF32 tensor cores.', ...prov(['cudaProgrammingGuide']) },
  { arch: 'Ada Lovelace', years: '2022–present', status: 'Supported', branch: 'GRD / Studio / RTX Enterprise', note: 'sm_8.9; DLSS 3 Frame Generation and FP8 tensor support.', ...prov(['cudaProgrammingGuide', 'dlss3']) },
  { arch: 'Hopper', years: '2022–present', status: 'Supported', branch: 'Data Center R620 LTSB', note: 'sm_9.0; H100/GH200; FP8 tensor cores, TMA and thread-block clusters.', ...prov(['cudaProgrammingGuide', 'dcMatrix']) },
  { arch: 'Blackwell', years: '2025–present', status: 'Supported', branch: 'GRD / Studio / RTX Enterprise / R620', note: 'sm_10.x datacenter, sm_12.x GeForce; FP4/FP6 tensor precision and DLSS 5.', ...prov(['cudaProgrammingGuide', 'dlss5', 'dcMatrix']) },
]

export const computeCapability = [
  { cc: '1.0 / 1.1 / 1.2 / 1.3', arch: 'Tesla', examples: 'Quadro FX 5800, early CUDA cards', frameworks: 'CUDA 6.5 era only; no modern framework wheels', status: 'obsolete', lastCuda: '6.x', ...prov(['legacyLinux3142', 'dcArchMatrix']) },
  { cc: '2.0 / 2.1', arch: 'Fermi', examples: 'GTX 480, GTX 580, Quadro 4000', frameworks: 'Legacy CUDA 8.x builds only', status: 'obsolete', lastCuda: '8.0', ...prov(['dcArchMatrix']) },
  { cc: '3.0 / 3.2', arch: 'Kepler (early)', examples: 'GTX 680, Quadro K2000', frameworks: 'Older CUDA 10.2 builds', status: 'obsolete', lastCuda: '10.2', ...prov(['dcArchMatrix']) },
  { cc: '3.5 / 3.7', arch: 'Kepler (GK110/GK210)', examples: 'GTX 780 Ti, GTX Titan, Quadro K6000', frameworks: 'CUDA 11.x is the last supported major', status: 'obsolete', lastCuda: '11.x', ...prov(['dcArchMatrix']) },
  { cc: '5.0 / 5.2 / 5.3', arch: 'Maxwell', examples: 'GTX 750 Ti, GTX 980 Ti, Quadro M6000', frameworks: 'CUDA 12.x still lists Maxwell; modern PyTorch builds may omit it', status: 'legacy', lastCuda: '12.x', ...prov(['dcArchMatrix', 'nvPytorch2611']) },
  { cc: '6.0 / 6.1', arch: 'Pascal', examples: 'P100, GTX 1080 Ti, Quadro P6000', frameworks: 'CUDA 12.x; PyTorch 26.11 containers no longer test Pascal', status: 'legacy', lastCuda: '12.x', ...prov(['dcArchMatrix', 'nvPytorch2611']) },
  { cc: '7.0', arch: 'Volta', examples: 'V100, GV100, Titan V', frameworks: 'Strong FP64; modern CUDA 12.x', status: 'legacy', lastCuda: '12.x', ...prov(['dcArchMatrix']) },
  { cc: '7.2', arch: 'Xavier', examples: 'Jetson AGX Xavier', frameworks: 'Jetson lifecycle, not desktop GRD', status: 'legacy', lastCuda: '11.x', ...prov(['cudaProgrammingGuide']) },
  { cc: '7.5', arch: 'Turing', examples: 'RTX 2080 Ti, Quadro RTX 6000, T4', frameworks: 'Full modern framework support; INT8/INT4 tensor core', status: 'supported', lastCuda: 'Current', ...prov(['cudaProgrammingGuide']) },
  { cc: '8.0', arch: 'Ampere (datacenter)', examples: 'A100, A30', frameworks: 'FP64/TF32/BF16 tensor cores; ideal for training', status: 'supported', lastCuda: 'Current', ...prov(['cudaProgrammingGuide']) },
  { cc: '8.6', arch: 'Ampere (consumer/workstation)', examples: 'RTX 3060, RTX 3090, RTX A6000', frameworks: 'TF32/BF16 tensor cores; broad wheel support', status: 'supported', lastCuda: 'Current', ...prov(['cudaProgrammingGuide']) },
  { cc: '8.7', arch: 'Orin', examples: 'Jetson Orin', frameworks: 'Jetson lifecycle; TF32/BF16 tensor cores', status: 'supported', lastCuda: 'Current', ...prov(['cudaProgrammingGuide']) },
  { cc: '8.9', arch: 'Ada Lovelace', examples: 'RTX 4090, RTX 6000 Ada, L4/L40S', frameworks: 'Adds FP8 tensor support', status: 'supported', lastCuda: 'Current', ...prov(['cudaProgrammingGuide']) },
  { cc: '9.0', arch: 'Hopper', examples: 'H100, GH200', frameworks: 'FP8 + FP64 tensor; TMA, clusters, distributed shared memory', status: 'supported', lastCuda: 'Current', ...prov(['cudaProgrammingGuide']) },
  { cc: '10.0', arch: 'Blackwell (datacenter)', examples: 'B200, GB200', frameworks: 'FP64/FP8/FP6/FP4 tensor; family compute_100f', status: 'supported', lastCuda: 'Current', ...prov(['cudaProgrammingGuide']) },
  { cc: '10.3', arch: 'Blackwell Ultra', examples: 'B300, GB300, DGX Station', frameworks: 'FP8/FP6/FP4 tensor; family compute_103f', status: 'supported', lastCuda: 'Current', ...prov(['cudaProgrammingGuide']) },
  { cc: '10.7', arch: 'Blackwell (variant)', examples: 'Blackwell FP64-oriented variant', frameworks: 'FP64/FP8/FP6/FP4 tensor; family compute_107f', status: 'supported', lastCuda: 'Current', ...prov(['cudaProgrammingGuide']) },
  { cc: '11.0', arch: 'Rubin-class / Jetson T', examples: 'Jetson T5000/T4000', frameworks: 'FP8/FP6/FP4 tensor; family compute_110f', status: 'supported', lastCuda: 'Current', ...prov(['cudaProgrammingGuide']) },
  { cc: '12.0', arch: 'GeForce Blackwell', examples: 'RTX 5090, RTX 5080, RTX PRO Blackwell', frameworks: 'FP8/FP6/FP4 tensor; family compute_120f', status: 'supported', lastCuda: 'Current', ...prov(['cudaProgrammingGuide']) },
  { cc: '12.1', arch: 'RTX Spark / GB10', examples: 'DGX Spark, RTX Spark N1X', frameworks: 'FP8/FP6/FP4 tensor; family compute_121f', status: 'supported', lastCuda: 'Current', ...prov(['cudaProgrammingGuide']) },
]

export const cudaCompatibility = [
  { toolkit: 'CUDA 13.x', minimumDriver: '>= 580', note: '13.5 → R620; 13.4 → R615; 13.3 → R610; 13.2 → R595; 13.1 → R590; 13.0 → R580.', ...prov(['cuda135']) },
  { toolkit: 'CUDA 12.x', minimumDriver: '>= 525 and < 580', note: 'Newer major branches drop older architectures; check per-architecture matrix.', ...prov(['cuda135', 'dcArchMatrix']) },
  { toolkit: 'CUDA 11.x', minimumDriver: '>= 450 and < 525', note: 'Cross-version minimum is 450.80.02 Linux / 452.39 Windows for CUDA 11.', ...prov(['cuda135']) },
]

export const precisionMatrix = [
  { arch: 'Pre-tensor (CC ≤ 6.x)', cc: '5.x / 6.x', fp32: 'Native', fp16: 'Emulated', tf32: '—', bf16: '—', fp8: '—', fp6: '—', fp4: '—', int8: 'CUDA cores', tensor: 'No tensor cores', ...prov(['cudaProgrammingGuide']) },
  { arch: 'Volta', cc: '7.0', fp32: 'Native', fp16: 'Tensor', tf32: '—', bf16: '—', fp8: '—', fp6: '—', fp4: '—', int8: 'CUDA cores', tensor: '1st gen', ...prov(['cudaProgrammingGuide']) },
  { arch: 'Turing', cc: '7.5', fp32: 'Native', fp16: 'Tensor', tf32: '—', bf16: '—', fp8: '—', fp6: '—', fp4: '—', int8: 'Tensor', tensor: '2nd gen · INT4 too', ...prov(['cudaProgrammingGuide']) },
  { arch: 'Ampere (A100)', cc: '8.0', fp32: 'Native', fp16: 'Tensor', tf32: 'Tensor', bf16: 'Tensor', fp8: '—', fp6: '—', fp4: '—', int8: 'Tensor', tensor: '3rd gen · FP64 tensor', ...prov(['cudaProgrammingGuide']) },
  { arch: 'Ampere (GA10x / Orin)', cc: '8.6 / 8.7', fp32: 'Native', fp16: 'Tensor', tf32: 'Tensor', bf16: 'Tensor', fp8: '—', fp6: '—', fp4: '—', int8: 'Tensor', tensor: '3rd gen · INT4 too', ...prov(['cudaProgrammingGuide']) },
  { arch: 'Ada Lovelace', cc: '8.9', fp32: 'Native', fp16: 'Tensor', tf32: 'Tensor', bf16: 'Tensor', fp8: 'Tensor', fp6: '—', fp4: '—', int8: 'Tensor', tensor: '4th gen · INT4 too', ...prov(['cudaProgrammingGuide']) },
  { arch: 'Hopper', cc: '9.0', fp32: 'Native', fp16: 'Tensor', tf32: 'Tensor', bf16: 'Tensor', fp8: 'Tensor', fp6: '—', fp4: '—', int8: 'Tensor', tensor: '4th gen · FP64 tensor', ...prov(['cudaProgrammingGuide']) },
  { arch: 'Blackwell B200', cc: '10.0', fp32: 'Native', fp16: 'Tensor', tf32: 'Tensor', bf16: 'Tensor', fp8: 'Tensor', fp6: 'Tensor', fp4: 'Tensor', int8: 'Tensor', tensor: '5th gen · FP64 tensor', ...prov(['cudaProgrammingGuide']) },
  { arch: 'Blackwell Ultra B300', cc: '10.3', fp32: 'Native', fp16: 'Tensor', tf32: 'Tensor', bf16: 'Tensor', fp8: 'Tensor', fp6: 'Tensor', fp4: 'Tensor', int8: 'Tensor', tensor: '5th gen', ...prov(['cudaProgrammingGuide']) },
  { arch: 'Blackwell variant', cc: '10.7', fp32: 'Native', fp16: 'Tensor', tf32: 'Tensor', bf16: 'Tensor', fp8: 'Tensor', fp6: 'Tensor', fp4: 'Tensor', int8: '—', tensor: '5th gen · FP64 tensor', ...prov(['cudaProgrammingGuide']) },
  { arch: 'Rubin / GeForce Blackwell', cc: '11.0 / 12.x', fp32: 'Native', fp16: 'Tensor', tf32: 'Tensor', bf16: 'Tensor', fp8: 'Tensor', fp6: 'Tensor', fp4: 'Tensor', int8: 'Tensor', tensor: '5th gen+', ...prov(['cudaProgrammingGuide']) },
]

export const computeFamilyCompatibility = [
  { family: 'compute_100f', targets: '10.0 / 10.3 / 10.7', ...prov(['cudaProgrammingGuide']) },
  { family: 'compute_103f', targets: '10.3 / 10.7', ...prov(['cudaProgrammingGuide']) },
  { family: 'compute_107f', targets: '10.7', ...prov(['cudaProgrammingGuide']) },
  { family: 'compute_110f', targets: '11.0', ...prov(['cudaProgrammingGuide']) },
  { family: 'compute_120f', targets: '12.0 / 12.1', ...prov(['cudaProgrammingGuide']) },
  { family: 'compute_121f', targets: '12.1', ...prov(['cudaProgrammingGuide']) },
]

export const graphicsApiMatrix = [
  { arch: 'Fermi', dx: 'D3D 11 · FL 11_0', vk: '—', gl: '≤ 4.6 (driver-dependent)', rt: 'No RT cores', dlss: 'No', status: 'obsolete', ...prov(['directX', 'opengl'], 'low') },
  { arch: 'Kepler', dx: 'D3D 11 · FL 11_0/11_1', vk: '1.2 (456.38+)', gl: '4.6 (418+)', rt: 'No RT cores', dlss: 'No', status: 'obsolete', ...prov(['directX', 'vulkan', 'opengl'], 'medium') },
  { arch: 'Maxwell / Pascal / Volta', dx: 'D3D 12 · FL 11_0/12_0', vk: '1.2 → 1.3', gl: '4.6 (418+)', rt: 'No RT cores', dlss: 'No', status: 'legacy', ...prov(['directX', 'vulkan', 'opengl'], 'medium') },
  { arch: 'Turing', dx: 'D3D 12 · FL 12_1 / Ultimate', vk: '1.4', gl: '4.6', rt: '1st gen RT cores', dlss: 'DLSS 1 / 2 / SR', status: 'supported', ...prov(['directX', 'vulkan', 'dlssDev']) },
  { arch: 'Ampere', dx: 'D3D 12 · FL 12_1 / Ultimate', vk: '1.4', gl: '4.6', rt: '2nd gen RT cores', dlss: 'DLSS SR; no FG', status: 'supported', ...prov(['directX', 'vulkan', 'dlssDev']) },
  { arch: 'Ada Lovelace', dx: 'D3D 12 · FL 12_1 / Ultimate', vk: '1.4', gl: '4.6', rt: '3rd gen RT cores', dlss: 'DLSS 3 Frame Generation', status: 'supported', ...prov(['directX', 'vulkan', 'dlss3']) },
  { arch: 'Blackwell', dx: 'D3D 12 · FL 12_1 / Ultimate', vk: '1.4', gl: '4.6', rt: '4th gen RT cores', dlss: 'DLSS 4 / 4.5 / 5', status: 'supported', ...prov(['directX', 'vulkan', 'dlss5']) },
]

export const interconnectMatrix = [
  { arch: 'Fermi / Kepler / Maxwell / Pascal', sli: 'SLI available (legacy/API-dependent)', nvlink: 'No NVLink on GeForce; select Pascal/Hopper workstation/datacenter', note: 'SLI is not a modern DX12/Vulkan feature; driver/game support is limited.', status: 'legacy', ...prov(['nvlinkProduct', 'rtx20SpecsCorroboration'], 'medium') },
  { arch: 'Volta', sli: '—', nvlink: 'Quadro GV100 / V100', note: 'NVLink for compute and memory pooling; not consumer SLI.', status: 'legacy', ...prov(['nvlinkProduct'], 'medium') },
  { arch: 'Turing', sli: 'No classic SLI', nvlink: 'Select RTX 2070 Super / 2080 / 2080 Super / 2080 Ti and Quadro RTX 5000+', note: 'Per-SKU bridge required; exact support should be checked on the product page.', status: 'supported', ...prov(['nvlinkProduct', 'rtx20SpecsCorroboration'], 'medium') },
  { arch: 'Ampere', sli: 'No', nvlink: 'RTX 3090 / 3090 Ti and RTX A5000 / A6000', note: 'Not on RTX 3080 or lower GeForce SKUs.', status: 'supported', ...prov(['nvlinkProduct'], 'medium') },
  { arch: 'Ada / Blackwell', sli: 'No', nvlink: 'Workstation/datacenter only; not on GeForce RTX 40/50', note: 'No official per-SKU matrix was available on the dynamic NVLink page; verify before multi-GPU purchases.', status: 'supported', ...prov(['nvlinkProduct'], 'low') },
]

export const dlssMatrix = [
  { feature: 'DLSS 1 (CNN super resolution)', rtx20: true, rtx30: false, rtx40: false, rtx50: false, quadro: 'Turing RTX, app dependent', note: 'RTX 20 launch feature.', ...prov(['dlssDev']) },
  { feature: 'DLSS 2 / 3 Super Resolution', rtx20: true, rtx30: true, rtx40: true, rtx50: true, quadro: 'App dependent', note: 'Transformer-based SR later added through DLSS 4.5.', ...prov(['dlssDev']) },
  { feature: 'DLSS 3 Frame Generation', rtx20: false, rtx30: false, rtx40: true, rtx50: true, quadro: 'Select RTX workstation, app dependent', note: 'Introduced with RTX 40.', ...prov(['dlss3']) },
  { feature: 'DLSS 4 Multi Frame Generation (up to 4×)', rtx20: false, rtx30: false, rtx40: false, rtx50: true, quadro: 'RTX PRO Blackwell only', note: 'Requires fifth-gen tensor cores.', ...prov(['dlssDev']) },
  { feature: 'DLSS 4.5 Super Resolution', rtx20: true, rtx30: true, rtx40: true, rtx50: true, quadro: 'App dependent', note: 'Second-generation transformer model.', ...prov(['dlssDev'], 'medium') },
  { feature: 'DLSS 4.5 Dynamic / 6× MFG', rtx20: false, rtx30: false, rtx40: false, rtx50: true, quadro: 'RTX PRO Blackwell only', note: 'Up to five generated frames per rendered frame.', ...prov(['dlssDev']) },
  { feature: 'DLSS 5 (3D-guided neural rendering)', rtx20: false, rtx30: false, rtx40: false, rtx50: true, quadro: 'No', note: 'Requires GRD 616.64 WHQL and supported game/plugin.', ...prov(['dlss5']) },
]

export const frameworkMatrix = [
  {
    framework: 'PyTorch',
    current: '2.15.0 (PyPI, 2026-10-28)',
    cuda: 'Get Started page still lists 2.7.0 with CUDA 11.8 / 12.6 / 12.8; Previous Versions reaches 2.14.1 with CUDA 12.6 / 13.0 / 13.2.',
    minimumCc: 'Pascal 6.1 broadly in older wheels; 26.11 NVIDIA containers no longer test Pascal.',
    precision: 'TF32 controls on Ampere+ after 2.9; FP16 full-accumulation flag needs CC ≥ 7.0; bfx9 needs CUDA build ≥ 12.9 and CC 10.0/10.3.',
    ...prov(['pypiTorch', 'pytorchGetStarted', 'pytorchPrevious', 'pytorchCudaNotes', 'nvPytorch2611'], 'high'),
  },
  {
    framework: 'NVIDIA PyTorch container',
    current: '26.11 · torch 2.15.0a0+fd23299d96 · Transformer Engine 2.21',
    cuda: 'CUDA 13.5.0; NGC 26.10–26.09 use CUDA 13.4.1.',
    minimumCc: 'Pascal no longer tested; Turing and newer recommended.',
    precision: 'Standalone MSLK handles torchao NVFP4 / MXFP paths.',
    ...prov(['nvPytorch2611', 'ngcMatrix']),
  },
  {
    framework: 'TensorFlow',
    current: '2.21.0 / 2.20.0 / 2.19.0 / 2.18.0 tested source builds',
    cuda: 'CUDA 12.5 + cuDNN 9.3; 2.17/2.16.1 use CUDA 12.3; 2.15 uses CUDA 12.2; 2.14–2.12 use 11.8; 2.11–2.5 use 11.2.',
    minimumCc: 'Depends on the corresponding CUDA build; pre-Turing support requires older releases.',
    precision: 'Mixed precision via CUDA/cuDNN build; no current NGC TensorFlow container in 26.x.',
    ...prov(['tfSource', 'ngcMatrix']),
  },
  {
    framework: 'TensorFlow on Windows',
    current: 'Native GPU build support ended after 2.10',
    cuda: 'Use WSL2 for TensorFlow ≥ 2.11 on Windows.',
    minimumCc: 'Same as underlying Linux CUDA build in WSL2.',
    precision: 'No native Windows GPU pip support after 2.10.',
    ...prov(['tfWindows']),
  },
]

export const compatibilityNotes = [
  {
    title: 'RTX is not just “a faster GTX”',
    text: 'Only RTX-branded cards have dedicated RT cores and tensor cores. GTX 16-series cards share Turing silicon but omit both — they cannot do hardware ray tracing or DLSS. This is the single biggest compatibility split in the lineup.',
    icon: 'rt',
  },
  {
    title: 'Driver branches are hardware-gated',
    text: 'Current GeForce GRD/Studio and RTX Enterprise branches cover Turing and newer GPUs. Maxwell, Pascal and Volta end at R580 (581.80 GRD / 582.99 RTX Enterprise); Kepler ends at R470 475.14; Fermi at R390; Tesla-era Quadro FX at R340.',
    icon: 'driver',
  },
  {
    title: 'Linux / Ubuntu: Pascal Quadro needs the 580 legacy branch',
    text: 'NVIDIA says Linux 580.* is the last series for Maxwell, Pascal and Volta. On Ubuntu, install nvidia-driver-580 (or nvidia-dkms-580 with MOK enrollment) and purge newer NVIDIA metapackages first. The newest branches cannot drive a Quadro P620 / GP107 card; do not mix NVIDIA .run installers with apt packages.',
    icon: 'driver',
  },
  {
    title: 'CUDA compute capability decides AI framework support',
    text: 'PyTorch and TensorFlow wheels are compiled for specific compute capabilities (sm_XX). CUDA 13.x needs driver ≥ 580, 12.x ≥ 525, and 11.x ≥ 450. Always check the CUDA Programming Guide and the PyTorch wheel you actually installed.',
    icon: 'cuda',
  },
  {
    title: 'Precision names are a hardware contract, not a software toggle',
    text: 'BF16 tensor support begins at compute capability 8.x; FP8 at 8.9; FP6/FP4 at 10.0. A driver update cannot add tensor datatypes that the silicon does not implement.',
    icon: 'cuda',
  },
  {
    title: 'VRAM matters more than raw FLOPS for local AI',
    text: 'A 24 GB RTX 3090 can load models that a faster 8 GB / 12 GB card cannot fit at all. ECC memory on Quadro / RTX workstation cards adds reliability for long jobs, but does not increase raw throughput.',
    icon: 'vram',
  },
]

export const referenceLinks = [
  { title: 'GeForce Game Ready drivers', desc: 'Latest consumer gaming drivers', url: DRIVER_LINKS.gameReady, group: 'Drivers' },
  { title: 'GeForce GRD 621.40 article', desc: 'Dated announcement for the current snapshot', url: sourceLink(sourceById.grd62140), group: 'Drivers' },
  { title: 'GeForce hotfix 621.35', desc: 'Targeted nvlog.nvlgstg fix', url: sourceLink(sourceById.hotfix62135), group: 'Drivers' },
  { title: 'NVIDIA Studio drivers', desc: 'Creator-certified driver downloads', url: DRIVER_LINKS.studio, group: 'Drivers' },
  { title: 'RTX / Quadro branch history', desc: 'Official branch first/final versions', url: sourceLink(sourceById.enterpriseHistory), group: 'Drivers' },
  { title: 'RTX Enterprise drivers', desc: 'Certified workstation / Quadro drivers', url: DRIVER_LINKS.enterprise, group: 'Drivers' },
  { title: 'Legacy driver search', desc: 'Find archived drivers for older GPUs', url: DRIVER_LINKS.legacy, group: 'Drivers' },
  { title: 'Data center driver lifecycle', desc: 'NFB / PB / LTSB definitions', url: sourceLink(sourceById.dcLifecycle), group: 'Lifecycle' },
  { title: 'Data center driver / CUDA matrix', desc: 'Branch EOL dates and CUDA support', url: sourceLink(sourceById.dcMatrix), group: 'Lifecycle' },
  { title: 'Maxwell / Pascal / Volta support plan', desc: 'R580 cutover and security window', url: sourceLink(sourceById.legacyMaxwellPascalVolta), group: 'Lifecycle' },
  { title: 'Linux legacy GPU support plan', desc: '580.* is the final Linux Pascal branch', url: sourceLink(sourceById.legacyLinux3142), group: 'Lifecycle' },
  { title: 'Quadro M/P/V support plan', desc: 'R580 is the final RTX Enterprise branch for Pascal Quadro', url: sourceLink(sourceById.legacyQuadroMpv), group: 'Lifecycle' },
  { title: 'Ubuntu install NVIDIA drivers', desc: 'Canonical apt / ubuntu-drivers guidance', url: sourceLink(sourceById.ubuntuInstall), group: 'Linux' },
  { title: 'Ubuntu nvidia-driver-580', desc: 'Legacy Pascal package in the Ubuntu archive', url: sourceLink(sourceById.ubuntuPkg580), group: 'Linux' },
  { title: 'Ubuntu DKMS / Secure Boot', desc: 'MOK, custom kernels and purge commands', url: sourceLink(sourceById.ubuntuDkms), group: 'Linux' },
  { title: 'Linux 580.196.07 supported chips', desc: 'NVIDIA README listing Quadro P620', url: sourceLink(sourceById.nvLinux580Readme), group: 'Linux' },
  { title: 'CUDA GPUs list', desc: 'Official compute capability table', url: DRIVER_LINKS.cudaGpus, group: 'Development' },
  { title: 'CUDA 13.5 release notes', desc: 'Driver minimums and branch mapping', url: sourceLink(sourceById.cuda135), group: 'Development' },
  { title: 'CUDA Programming Guide', desc: 'Compute capability and tensor dtype rules', url: sourceLink(sourceById.cudaProgrammingGuide), group: 'Development' },
  { title: 'PyTorch on PyPI', desc: 'Current stable torch release metadata', url: sourceLink(sourceById.pypiTorch), group: 'Development' },
  { title: 'PyTorch CUDA notes', desc: 'TF32, FP16 accumulation and bfx9 requirements', url: sourceLink(sourceById.pytorchCudaNotes), group: 'Development' },
  { title: 'TensorFlow source builds', desc: 'Tested TensorFlow / CUDA / cuDNN matrix', url: sourceLink(sourceById.tfSource), group: 'Development' },
  { title: 'NVIDIA Vulkan driver support', desc: 'Vulkan 1.4 and Vulkan SC availability', url: sourceLink(sourceById.vulkan), group: 'Technologies' },
  { title: 'Microsoft D3D feature levels', desc: '12_0 / 12_1 capability definitions', url: sourceLink(sourceById.directX), group: 'Technologies' },
  { title: 'NVIDIA DLSS', desc: 'DLSS 4 / 4.5 feature page', url: sourceLink(sourceById.dlssDev), group: 'Technologies' },
  { title: 'DLSS 5 announcement', desc: 'RTX 50-only 3D-guided neural rendering', url: sourceLink(sourceById.dlss5), group: 'Technologies' },
  { title: 'NVLink for workstations', desc: 'Multi-GPU interconnect overview', url: sourceLink(sourceById.nvlinkProduct), group: 'Technologies' },
]

export const methodology = [
  'Driver facts are a dated snapshot (2026-11-27), not an evergreen claim. Exact point releases change frequently; follow the official links for the latest release.',
  'Every branch, lifecycle date and compatibility row carries source IDs resolved in driverSources.js, including source type, publisher date where available, and a confidence rating.',
  'Official NVIDIA docs, news, support articles, Linux driver README files and the GeForce driver lookup API are primary sources. Canonical package / documentation pages are primary sources for Ubuntu guidance. Wayback snapshots are used only where custhelp pages are no longer directly reachable.',
  'Third-party pages are used only to corroborate dynamic NVIDIA product pages (notably per-SKU NVLink availability) and are marked medium confidence.',
  'Hardware specifications were cross-checked against NVIDIA product pages and published specification tables (see per-card source links).',
  'Gaming index is a curated relative raster-performance guide at 1440p Ultra, normalised so RTX 4090 = 100. It does not include DLSS frame generation.',
  'AI index is a curated relative-throughput guide normalised so RTX 5090 = 100. It weights tensor-core generation, supported precisions (FP16/BF16/FP8/FP4), raw FP32 throughput and VRAM capacity — it is not a single benchmark.',
  'Real-world FPS and training time depend on the game, engine, model, batch size, CPU, driver version and cooling. Use the indices for comparison, not as absolute predictions.',
]
