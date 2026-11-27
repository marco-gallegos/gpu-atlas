<script setup>
import { computed } from 'vue'

const props = defineProps({ gpus: { type: Array, required: true } })
const emit = defineEmits(['remove'])

const rows = computed(() => [
  {
    label: 'Family / segment',
    value: g => `${g.family} · ${g.segment}`,
  },
  { label: 'Released', value: g => g.released },
  { label: 'Architecture', value: g => g.arch },
  { label: 'Launch MSRP', value: g => g.price ? `$${g.price}` : '—' },
  { label: 'Gaming index', value: g => String(g.gaming), best: g => g.gaming, bar: g => g.gaming / 133 * 100 },
  { label: 'AI index', value: g => String(g.ai), best: g => g.ai, bar: g => g.ai },
  { label: 'CUDA cores', value: g => g.cuda ? g.cuda.toLocaleString() : '—', best: g => g.cuda },
  { label: 'Tensor cores', value: g => g.tensor ? `${g.tensor.toLocaleString()} (${g.tensorGen})` : '—' },
  { label: 'RT cores', value: g => g.rt ? String(g.rt) : '—' },
  { label: 'Boost clock', value: g => g.boost ? `${g.boost} MHz` : '—' },
  { label: 'VRAM', value: g => g.vram ? `${g.vram} GB ${g.memType}` : '—', best: g => g.vram },
  { label: 'Bandwidth', value: g => g.bandwidth ? `${g.bandwidth} GB/s` : '—', best: g => g.bandwidth },
  { label: 'FP32', value: g => g.fp32 ? `${g.fp32} TFLOPS` : '—', best: g => g.fp32 },
  { label: 'FP16', value: g => g.fp16 ? `${g.fp16} TFLOPS` : '—', best: g => g.fp16 },
  { label: 'FP64', value: g => g.fp64 ? `${g.fp64} TFLOPS` : '—', best: g => g.fp64 },
  { label: 'TDP', value: g => g.tdp ? `${g.tdp} W` : '—', lowerBetter: true },
  { label: 'Compute capability', value: g => g.cc },
  { label: 'DirectX / Vulkan', value: g => `${g.dx} · ${g.vk}` },
  { label: 'DLSS', value: g => g.dlss },
  { label: 'Ray tracing', value: g => g.rayTracing ? 'Yes' : 'No' },
  { label: 'NVLink', value: g => g.nvlink ? 'Yes' : 'No' },
  { label: 'ECC VRAM', value: g => g.ecc ? 'Yes' : 'No' },
  { label: 'Driver branch', value: g => g.driverBranch },
  { label: 'Driver status', value: g => g.driverLabel },
  { label: 'Best suited for', value: g => g.use.join(', ') || '—' },
])

function isBest(row, gpu) {
  if (!row.best) return false
  const values = props.gpus.map(row.best).filter(v => typeof v === 'number')
  if (values.length < 2) return false
  const target = row.lowerBetter ? Math.min(...values) : Math.max(...values)
  return row.best(gpu) === target
}
</script>

<template>
  <section class="compare-panel">
    <h2>Side-by-side comparison</h2>
    <p class="panel-sub">Green values mark the highest spec in this selection (lowest for TDP). Scores are comparative indices, not measured FPS.</p>
    <div class="compare-scroll">
      <table class="compare-table">
        <thead>
          <tr>
            <th>Specification</th>
            <th v-for="gpu in gpus" :key="gpu.id" class="col-head">
              {{ gpu.name }}
              <button class="btn btn-sm btn-ghost" style="margin-left: 6px" @click="emit('remove', gpu.id)" :aria-label="`Remove ${gpu.name}`">×</button>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.label">
            <th>{{ row.label }}</th>
            <td v-for="gpu in gpus" :key="gpu.id" :class="{ winner: isBest(row, gpu) }">
              {{ row.value(gpu) }}
              <div v-if="row.bar && isBest(row, gpu)" class="mini-bar"><i :style="{ width: Math.min(row.bar(gpu), 100) + '%' }" /></div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
