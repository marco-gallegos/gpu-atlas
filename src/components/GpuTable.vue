<script setup>
import { computed } from 'vue'
import { formatNumber } from '../data/gpus'

const props = defineProps({
  gpus: { type: Array, required: true },
  selected: { type: Array, required: true },
  sortKey: { type: String, required: true },
  sortDir: { type: String, required: true },
})

const emit = defineEmits(['sort', 'toggle', 'detail', 'reset'])

const columns = [
  { key: 'name', label: 'GPU' },
  { key: 'family', label: 'Family' },
  { key: 'generation', label: 'Gen' },
  { key: 'arch', label: 'Architecture' },
  { key: 'released', label: 'Released' },
  { key: 'gaming', label: 'Gaming' },
  { key: 'ai', label: 'AI' },
  { key: 'cuda', label: 'CUDA cores' },
  { key: 'vram', label: 'VRAM' },
  { key: 'bandwidth', label: 'Bandwidth' },
  { key: 'boost', label: 'Boost' },
  { key: 'tdp', label: 'TDP' },
  { key: 'cc', label: 'CC' },
  { key: 'driverBranch', label: 'Driver' },
]

function familyClass(family) {
  if (family.includes('Workstation')) return 'badge-workstation'
  if (family.includes('RTX')) return 'badge-rtx'
  if (family.includes('Quadro')) return 'badge-quadro'
  return 'badge-gtx'
}

function driverClass(gpu) {
  if (gpu.driverStatus === 'enterprise') return 'badge-enterprise'
  if (gpu.driverStatus === 'discontinued') return 'badge-discontinued'
  if (gpu.driverStatus === 'legacy') return 'badge-legacy'
  return 'badge-current'
}

function shortDriver(gpu) {
  return gpu.driverShort || (gpu.driverStatus === 'enterprise' ? 'Enterprise' : 'Current')
}

function sortIcon(key) {
  if (props.sortKey !== key) return ''
  return props.sortDir === 'asc' ? '▲' : '▼'
}

const maxGaming = computed(() => Math.max(...props.gpus.map(g => g.gaming || 0), 1))
const maxAi = computed(() => Math.max(...props.gpus.map(g => g.ai || 0), 1))
</script>

<template>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th class="no-sort" title="Add to comparison" style="width: 36px; text-align: center">+</th>
          <th v-for="col in columns" :key="col.key" @click="emit('sort', col.key)">
            {{ col.label }}<span v-if="sortIcon(col.key)" class="sort-arrow">{{ sortIcon(col.key) }}</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="gpu in gpus" :key="gpu.id" :class="{ selected: selected.includes(gpu.id) }">
          <td style="text-align: center">
            <input
              type="checkbox"
              class="check"
              :checked="selected.includes(gpu.id)"
              :aria-label="`Add ${gpu.name} to comparison`"
              @change="emit('toggle', gpu.id)"
            />
          </td>
          <td>
            <div class="gpu-name" @click="emit('detail', gpu.id)">{{ gpu.name }}</div>
            <div class="gpu-sub">{{ gpu.segment }} · {{ gpu.arch }}</div>
          </td>
          <td><span class="badge" :class="familyClass(gpu.family)">{{ gpu.family.replace(' / Titan', '') }}</span></td>
          <td class="mono">{{ gpu.generation }}</td>
          <td class="muted">{{ gpu.arch }}</td>
          <td class="muted">{{ gpu.released }}</td>
          <td class="score-cell">
            <div class="score-bar-wrap">
              <div class="score-bar score-gaming"><i :style="{ width: (gpu.gaming / maxGaming * 100) + '%' }" /></div>
              <span class="score-num">{{ gpu.gaming }}</span>
            </div>
          </td>
          <td class="score-cell">
            <div class="score-bar-wrap">
              <div class="score-bar score-ai"><i :style="{ width: (gpu.ai / maxAi * 100) + '%' }" /></div>
              <span class="score-num">{{ gpu.ai }}</span>
            </div>
          </td>
          <td class="mono">{{ formatNumber(gpu.cuda) }}</td>
          <td class="mono">{{ gpu.vram ? gpu.vram + ' GB' : '—' }} <span class="dim">/ {{ gpu.memType }}</span></td>
          <td class="mono">{{ gpu.bandwidth ? gpu.bandwidth + ' GB/s' : '—' }}</td>
          <td class="mono">{{ gpu.boost ? gpu.boost + ' MHz' : '—' }}</td>
          <td class="mono">{{ gpu.tdp ? gpu.tdp + ' W' : '—' }}</td>
          <td class="mono">{{ gpu.cc }}</td>
          <td :title="`${gpu.driverLabel} · ${gpu.driverVersion} (${gpu.driverDate})`">
            <span class="badge" :class="driverClass(gpu)">{{ shortDriver(gpu) }}</span>
          </td>
        </tr>
      </tbody>
    </table>
    <div v-if="!gpus.length" class="empty-state">
      <strong>No GPUs match your filters</strong>
      <p>Try a different model name, or clear the search and filters.</p>
      <button class="btn btn-sm btn-primary" @click="emit('reset')">Reset filters</button>
    </div>
  </div>
</template>
