<script setup>
import { computed, ref, watch } from 'vue'
import { gpus, families, generations, architectures } from './data/gpus'
import GpuTable from './components/GpuTable.vue'
import GpuDetail from './components/GpuDetail.vue'
import ComparePanel from './components/ComparePanel.vue'
import DriverPanel from './components/DriverPanel.vue'
import ReferencesPanel from './components/ReferencesPanel.vue'

const tab = ref('compare')
const query = ref('')
const family = ref('All')
const generation = ref('All')
const architecture = ref('All')
const sortKey = ref('gaming')
const sortDir = ref('desc')
const selected = ref([])
const detailId = ref(null)

// Normalize punctuation and whitespace so "gtx-1630", "GTX  1630" and "1630"
// all find the same card. Every token must match somewhere in the record.
function normalizeSearch(value) {
  return String(value ?? '').toLowerCase().replace(/[^a-z0-9.]+/g, ' ').trim()
}

const searchTokens = computed(() => normalizeSearch(query.value).split(' ').filter(Boolean))
const searchable = computed(() => new Map(gpus.map(gpu => [gpu.id, normalizeSearch([
  gpu.id,
  gpu.name,
  gpu.arch,
  gpu.family,
  gpu.generation,
  gpu.cc,
  `compute capability ${gpu.cc}`,
  gpu.segment,
  ...gpu.use,
].join(' '))])))

const filtered = computed(() => {
  const list = gpus.filter(gpu => {
    if (family.value !== 'All' && !gpu.family.includes(family.value)) return false
    if (generation.value !== 'All' && gpu.generation !== generation.value) return false
    if (architecture.value !== 'All' && gpu.arch !== architecture.value) return false
    if (!searchTokens.value.length) return true
    const haystack = searchable.value.get(gpu.id) || ''
    return searchTokens.value.every(token => haystack.includes(token))
  })
  return list.sort((a, b) => {
    const av = a[sortKey.value]
    const bv = b[sortKey.value]
    let cmp
    if (av === null || av === undefined || av === '') cmp = 1
    else if (bv === null || bv === undefined || bv === '') cmp = -1
    else if (typeof av === 'number' && typeof bv === 'number') cmp = av - bv
    else cmp = String(av).localeCompare(String(bv), undefined, { numeric: true })
    return sortDir.value === 'asc' ? cmp : -cmp
  })
})

const selectedGpus = computed(() => selected.value.map(id => gpus.find(g => g.id === id)).filter(Boolean))
const detailGpu = computed(() => detailId.value ? gpus.find(g => g.id === detailId.value) : null)

function setSort(key) {
  if (sortKey.value === key) sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
  else { sortKey.value = key; sortDir.value = key === 'name' || key === 'released' || key === 'arch' ? 'asc' : 'desc' }
}

function toggleSelected(id) {
  const i = selected.value.indexOf(id)
  if (i >= 0) selected.value.splice(i, 1)
  else if (selected.value.length < 6) selected.value.push(id)
}

function clearFilters() {
  query.value = ''
  family.value = 'All'
  generation.value = 'All'
  architecture.value = 'All'
}

watch(family, () => { generation.value = 'All'; architecture.value = 'All' })

function handleKey(e) {
  if (e.key === 'Escape') detailId.value = null
}
window.addEventListener('keydown', handleKey)
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <div class="brand">
        <div class="brand-mark">G</div>
        <div>
          <h1>GPU Atlas</h1>
          <p>GTX · QUADRO · RTX — EVERY GENERATION</p>
        </div>
      </div>
      <div class="header-meta">
        <span><strong>{{ gpus.length }}</strong> GPUs indexed</span>
        <span><strong>{{ generations.length - 1 }}</strong> generations</span>
        <span><strong>{{ architectures.length - 1 }}</strong> architectures</span>
        <span class="dim">Researched Nov 2026</span>
      </div>
    </header>

    <nav class="tabs" aria-label="Main sections">
      <button class="tab" :class="{ active: tab === 'compare' }" @click="tab = 'compare'">Compare GPUs</button>
      <button class="tab" :class="{ active: tab === 'drivers' }" @click="tab = 'drivers'">Drivers &amp; Compatibility</button>
      <button class="tab" :class="{ active: tab === 'references' }" @click="tab = 'references'">References</button>
    </nav>

    <main v-if="tab === 'compare'">
      <div class="filter-bar">
        <div class="field search-field">
          <label for="search">Search</label>
          <div class="search-wrap">
            <input
              id="search"
              v-model="query"
              type="search"
              autocomplete="off"
              spellcheck="false"
              enterkeyhint="search"
              placeholder="Model, arch, CC or use case…"
              @keydown.esc="query = ''"
            />
            <button v-if="query" class="search-clear" aria-label="Clear search" @click="query = ''">×</button>
          </div>
        </div>
        <div class="field family-field">
          <label for="family">Family</label>
          <select id="family" v-model="family">
            <option v-for="f in families" :key="f" :value="f">{{ f }}</option>
          </select>
        </div>
        <div class="field generation-field">
          <label for="generation">Generation</label>
          <select id="generation" v-model="generation">
            <option v-for="g in generations" :key="g" :value="g">{{ g }}</option>
          </select>
        </div>
        <div class="field architecture-field">
          <label for="architecture">Architecture</label>
          <select id="architecture" v-model="architecture">
            <option v-for="a in architectures" :key="a" :value="a">{{ a }}</option>
          </select>
        </div>
        <button class="btn btn-ghost reset-btn" @click="clearFilters">Reset</button>
      </div>

      <div class="results-bar">
        <h2>{{ filtered.length }} GPU{{ filtered.length === 1 ? '' : 's' }} <span class="dim">/ {{ gpus.length }}</span></h2>
        <span class="hint">Click a GPU name for full details · tick the box to compare up to 6 cards · click a column header to sort</span>
      </div>

      <GpuTable
        :gpus="filtered"
        :selected="selected"
        :sort-key="sortKey"
        :sort-dir="sortDir"
        @sort="setSort"
        @toggle="toggleSelected"
        @detail="detailId = $event"
        @reset="clearFilters"
      />

      <div class="compare-tray">
        <span class="tray-label">Compare ({{ selected.length }}/6):</span>
        <template v-if="selectedGpus.length">
          <span v-for="gpu in selectedGpus" :key="gpu.id" class="tray-chip">
            {{ gpu.name.replace('GeForce ', '').replace('NVIDIA ', '') }}
            <button @click="toggleSelected(gpu.id)" aria-label="Remove">×</button>
          </span>
        </template>
        <span v-else class="tray-empty">Select cards from the table above…</span>
        <span class="tray-spacer" />
        <button class="btn btn-sm btn-ghost" :disabled="!selected.length" @click="selected = []">Clear</button>
        <button class="btn btn-sm btn-primary" :disabled="selected.length < 2" @click="document.querySelector('.compare-panel')?.scrollIntoView({ behavior: 'smooth' })">
          View comparison ↓
        </button>
      </div>

      <ComparePanel v-if="selectedGpus.length >= 2" :gpus="selectedGpus" @remove="toggleSelected" />
    </main>

    <main v-else-if="tab === 'drivers'"><DriverPanel /></main>
    <main v-else><ReferencesPanel /></main>

    <footer>
      <span>GPU Atlas — an independent comparison project. Not affiliated with NVIDIA Corporation.</span>
      <span>All trademarks are the property of their respective owners.</span>
    </footer>

    <GpuDetail v-if="detailGpu" :gpu="detailGpu" @close="detailId = null" />
  </div>
</template>
