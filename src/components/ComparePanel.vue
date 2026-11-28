<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'

const props = defineProps({ gpus: { type: Array, required: true } })
const emit = defineEmits(['remove'])

const STORAGE_KEY = 'gpu-atlas-compare-view'

const viewOptions = [
  { id: 'auto', label: 'Auto', hint: 'Full on desktop, Thin on small landscape screens' },
  { id: 'compact', label: 'Thin', hint: 'Core specs only, sized to fit narrow screens' },
  { id: 'horizontal', label: 'Horizontal', hint: 'One GPU per row in a simple wide table' },
  { id: 'full', label: 'Full', hint: 'Every spec in the detailed comparison table' },
]

function initialView() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (viewOptions.some(option => option.id === saved)) return saved
  } catch { /* storage may be disabled */ }
  return 'auto'
}

function isSmallLandscape() {
  if (typeof window === 'undefined') return false
  return window.innerWidth <= 900 && window.innerWidth > window.innerHeight
}

const viewPreference = ref(initialView())
const smallLandscape = ref(isSmallLandscape())

function updateViewport() {
  smallLandscape.value = isSmallLandscape()
}

onMounted(() => {
  updateViewport()
  window.addEventListener('resize', updateViewport, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('resize', updateViewport)
})

watch(viewPreference, (value) => {
  try { localStorage.setItem(STORAGE_KEY, value) } catch { /* storage may be disabled */ }
})

const viewMode = computed(() => {
  if (viewPreference.value !== 'auto') return viewPreference.value
  return smallLandscape.value ? 'compact' : 'full'
})

const viewHint = computed(() => {
  const base = viewOptions.find(option => option.id === viewMode.value)?.hint || ''
  return viewPreference.value === 'auto' ? `Auto → ${viewMode.value === 'compact' ? 'Thin' : 'Full'}. ${base}` : base
})

const allRows = [
  {
    label: 'Family / segment',
    shortLabel: 'Family',
    value: g => `${g.family} · ${g.segment}`,
  },
  { label: 'Released', shortLabel: 'Released', value: g => g.released },
  { label: 'Architecture', shortLabel: 'Arch', value: g => g.arch },
  { label: 'Launch MSRP', shortLabel: 'MSRP', value: g => g.price ? `$${g.price}` : '—' },
  { label: 'Gaming index', shortLabel: 'Game', value: g => String(g.gaming), best: g => g.gaming, bar: g => g.gaming / 133 * 100 },
  { label: 'AI index', shortLabel: 'AI', value: g => String(g.ai), best: g => g.ai, bar: g => g.ai },
  { label: 'CUDA cores', shortLabel: 'CUDA', value: g => g.cuda ? g.cuda.toLocaleString() : '—', best: g => g.cuda },
  { label: 'Tensor cores', shortLabel: 'Tensor', value: g => g.tensor ? `${g.tensor.toLocaleString()} (${g.tensorGen})` : '—' },
  { label: 'RT cores', shortLabel: 'RT', value: g => g.rt ? String(g.rt) : '—' },
  { label: 'Boost clock', shortLabel: 'Boost', value: g => g.boost ? `${g.boost} MHz` : '—' },
  { label: 'VRAM', shortLabel: 'VRAM', value: g => g.vram ? `${g.vram} GB ${g.memType}` : '—', best: g => g.vram },
  { label: 'Bandwidth', shortLabel: 'Bandwidth', value: g => g.bandwidth ? `${g.bandwidth} GB/s` : '—', best: g => g.bandwidth },
  { label: 'FP32', shortLabel: 'FP32', value: g => g.fp32 ? `${g.fp32} TFLOPS` : '—', best: g => g.fp32 },
  { label: 'FP16', shortLabel: 'FP16', value: g => g.fp16 ? `${g.fp16} TFLOPS` : '—', best: g => g.fp16 },
  { label: 'FP64', shortLabel: 'FP64', value: g => g.fp64 ? `${g.fp64} TFLOPS` : '—', best: g => g.fp64 },
  { label: 'TDP', shortLabel: 'TDP', value: g => g.tdp ? `${g.tdp} W` : '—', lowerBetter: true },
  { label: 'Compute capability', shortLabel: 'CC', value: g => g.cc },
  { label: 'DirectX / Vulkan', shortLabel: 'DX / VK', value: g => `${g.dx} · ${g.vk}` },
  { label: 'DLSS', shortLabel: 'DLSS', value: g => g.dlss },
  { label: 'Ray tracing', shortLabel: 'RT cores', value: g => g.rayTracing ? 'Yes' : 'No' },
  { label: 'NVLink', shortLabel: 'NVLink', value: g => g.nvlink ? 'Yes' : 'No' },
  { label: 'ECC VRAM', shortLabel: 'ECC', value: g => g.ecc ? 'Yes' : 'No' },
  { label: 'Driver branch', shortLabel: 'Driver', value: g => g.driverBranch },
  { label: 'Driver status', shortLabel: 'Status', value: g => g.driverLabel },
  { label: 'Best suited for', shortLabel: 'Use', value: g => g.use.join(', ') || '—' },
]

const compactLabels = new Set([
  'Family / segment',
  'Architecture',
  'Gaming index',
  'AI index',
  'CUDA cores',
  'VRAM',
  'TDP',
  'Compute capability',
  'Driver branch',
])

const displayRows = computed(() => viewMode.value === 'compact'
  ? allRows.filter(row => compactLabels.has(row.label))
  : allRows)

const horizontalColumns = [
  { key: 'gpu', label: 'GPU' },
  { key: 'arch', label: 'Arch', value: g => g.arch },
  { key: 'gaming', label: 'Game', value: g => String(g.gaming), best: g => g.gaming },
  { key: 'ai', label: 'AI', value: g => String(g.ai), best: g => g.ai },
  { key: 'vram', label: 'VRAM', value: g => g.vram ? `${g.vram}GB ${g.memType}` : '—', best: g => g.vram },
  { key: 'tdp', label: 'TDP', value: g => g.tdp ? `${g.tdp}W` : '—', best: g => g.tdp, lowerBetter: true },
  { key: 'driver', label: 'Driver', value: g => g.driverShort || g.driverBranch },
]

function bestFor(selected, getter, lowerBetter = false) {
  if (!getter) return false
  const values = props.gpus.map(getter).filter(v => typeof v === 'number')
  if (values.length < 2) return false
  const target = lowerBetter ? Math.min(...values) : Math.max(...values)
  return selected === target
}

function isBest(row, gpu) {
  return bestFor(row.best?.(gpu), row.best, row.lowerBetter)
}

function isColumnBest(column, gpu) {
  return bestFor(column.best?.(gpu), column.best, column.lowerBetter)
}

function shortName(gpu) {
  return gpu.name
    .replace(/^GeForce\s+/, '')
    .replace(/^NVIDIA\s+/, '')
    .replace(/^Quadro\s+/, 'Q ')
    .replace(/^RTX PRO\s+/, 'PRO ')
}

function rowLabel(row) {
  return viewMode.value === 'compact' ? (row.shortLabel || row.label) : row.label
}
</script>

<template>
  <section class="compare-panel" :class="`view-${viewMode}`">
    <div class="compare-head">
      <div>
        <h2>Side-by-side comparison</h2>
        <p class="panel-sub">Green values mark the highest spec in this selection (lowest for TDP). Scores are comparative indices, not measured FPS.</p>
      </div>
      <div class="compare-toolbar" role="group" aria-label="Comparison table layout">
        <span class="toolbar-label">View</span>
        <button
          v-for="option in viewOptions"
          :key="option.id"
          class="view-btn"
          :class="{ active: viewPreference === option.id }"
          :aria-pressed="viewPreference === option.id"
          :title="option.hint"
          @click="viewPreference = option.id"
        >{{ option.label }}</button>
      </div>
    </div>
    <p class="compare-hint">{{ viewHint }}</p>

    <div v-if="viewMode === 'horizontal'" class="compare-scroll horizontal-scroll">
      <table class="compare-table horizontal-table">
        <thead>
          <tr>
            <th v-for="column in horizontalColumns" :key="column.key">{{ column.label }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="gpu in gpus" :key="gpu.id">
            <th scope="row" :title="gpu.name">
              <span>{{ shortName(gpu) }}</span>
              <button class="btn btn-sm btn-ghost remove-sm" @click="emit('remove', gpu.id)" :aria-label="`Remove ${gpu.name}`">×</button>
            </th>
            <td
              v-for="column in horizontalColumns.slice(1)"
              :key="column.key"
              :class="{ winner: isColumnBest(column, gpu) }"
            >{{ column.value(gpu) }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-else class="compare-scroll">
      <table class="compare-table">
        <thead>
          <tr>
            <th>{{ viewMode === 'compact' ? 'Spec' : 'Specification' }}</th>
            <th v-for="gpu in gpus" :key="gpu.id" class="col-head" :title="gpu.name">
              {{ viewMode === 'compact' ? shortName(gpu) : gpu.name }}
              <button class="btn btn-sm btn-ghost" :class="{ 'remove-sm': viewMode === 'compact' }" @click="emit('remove', gpu.id)" :aria-label="`Remove ${gpu.name}`">×</button>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in displayRows" :key="row.label">
            <th :title="row.label">{{ rowLabel(row) }}</th>
            <td v-for="gpu in gpus" :key="gpu.id" :class="{ winner: isBest(row, gpu) }" :title="String(row.value(gpu))">
              {{ row.value(gpu) }}
              <div v-if="row.bar && viewMode !== 'compact' && isBest(row, gpu)" class="mini-bar"><i :style="{ width: Math.min(row.bar(gpu), 100) + '%' }" /></div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
