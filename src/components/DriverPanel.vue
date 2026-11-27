<script setup>
import {
  driverBranches,
  enterpriseBranchHistory,
  supportTimeline,
  computeCapability,
  precisionMatrix,
  dlssMatrix,
  compatibilityNotes,
} from '../data/drivers'
import { DRIVER_LINKS } from '../data/gpus'

const iconMap = { rt: '◎', driver: '⚙', cuda: '▦', vram: '▤', power: '⚡' }
</script>

<template>
  <div>
    <div class="page-intro">
      <h2>Driver branches &amp; compatibility</h2>
      <p>Understanding which driver branch supports your GPU — and what that means for gaming, CUDA and AI frameworks. Exact version numbers change constantly; follow the official links for the latest release.</p>
    </div>

    <div class="section-title">Driver branches at a glance</div>
    <div class="card-grid">
      <a v-for="branch in driverBranches" :key="branch.id" class="info-card" :href="branch.url" target="_blank" rel="noopener" style="color: inherit">
        <div class="card-icon" :class="branch.color">⚙</div>
        <h3>{{ branch.name }}</h3>
        <span class="badge" :class="`badge-${branch.color === 'violet' ? 'quadro' : branch.color === 'amber' ? 'legacy' : 'current'}`">{{ branch.badge }}</span>
        <p style="margin-top: 10px">{{ branch.focus }}</p>
        <p><strong style="color: var(--text-muted)">Audience:</strong> {{ branch.audience }}</p>
        <p><strong style="color: var(--text-muted)">Cadence:</strong> {{ branch.cadence }}</p>
        <ul><li v-for="p in branch.pros" :key="p">✓ {{ p }}</li></ul>
        <div class="dim" style="font-size: 11px; margin-top: 10px">Official download ↗</div>
      </a>
    </div>

    <div class="data-section">
      <h3>Support timeline by architecture</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Architecture</th><th>Years</th><th>Status</th><th>Driver branch</th><th>Notes</th></tr></thead>
          <tbody>
            <tr v-for="row in supportTimeline" :key="row.arch">
              <td class="mono" style="color: var(--text)">{{ row.arch }}</td>
              <td class="mono muted">{{ row.years }}</td>
              <td><span class="status-pill" :class="row.status.toLowerCase().replace(/[^a-z]+/g, '')">{{ row.status }}</span></td>
              <td class="mono">{{ row.branch }}</td>
              <td class="muted">{{ row.note }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="data-section">
      <h3>NVIDIA RTX Enterprise production branches (2026)</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Branch</th><th>Update</th><th>Version</th><th>Released</th><th>Details</th></tr></thead>
          <tbody>
            <tr v-for="row in enterpriseBranchHistory" :key="row.branch + row.update">
              <td class="mono" style="color: var(--text)">{{ row.branch }}</td>
              <td class="mono muted">{{ row.update }}</td>
              <td class="mono">{{ row.version }}</td>
              <td class="mono muted">{{ row.released }}</td>
              <td><a :href="row.url" target="_blank" rel="noopener">NVIDIA ↗</a></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="dim" style="font-size: 12px; margin-top: 8px">Point releases change regularly. Game Ready and Studio versions are published dynamically on their download pages; use the branch cards above for the current build.</p>
    </div>

    <div class="data-section">
      <h3>CUDA compute capability — AI framework compatibility</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Compute capability</th><th>Architecture</th><th>Example GPUs</th><th>Framework support</th><th>Status</th></tr></thead>
          <tbody>
            <tr v-for="row in computeCapability" :key="row.cc">
              <td class="mono" style="color: var(--text)">sm_{{ row.cc.replace(/[\s/]/g, '') }}</td>
              <td>{{ row.arch }}</td>
              <td class="muted">{{ row.examples }}</td>
              <td>{{ row.frameworks }}</td>
              <td><span class="status-pill" :class="row.status">{{ row.status }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="dim" style="font-size: 12px; margin-top: 8px">Verify the exact compute capability of your GPU at <a :href="DRIVER_LINKS.cudaGpus" target="_blank" rel="noopener">developer.nvidia.com/cuda-gpus ↗</a></p>
    </div>

    <div class="data-section">
      <h3>Precision support matrix</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Architecture</th><th>FP32</th><th>FP16</th><th>BF16</th><th>FP8</th><th>FP4</th><th>Tensor cores</th></tr></thead>
          <tbody>
            <tr v-for="row in precisionMatrix" :key="row.arch">
              <td style="color: var(--text); font-weight: 600">{{ row.arch }}</td>
              <td class="mono">{{ row.fp32 }}</td>
              <td class="mono">{{ row.fp16 }}</td>
              <td class="mono">{{ row.bf16 }}</td>
              <td class="mono">{{ row.fp8 }}</td>
              <td class="mono">{{ row.fp4 }}</td>
              <td>{{ row.tensor }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="data-section">
      <h3>DLSS feature support</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Feature</th><th>RTX 20</th><th>RTX 30</th><th>RTX 40</th><th>RTX 50</th><th>Workstation RTX</th></tr></thead>
          <tbody>
            <tr v-for="row in dlssMatrix" :key="row.feature">
              <td style="color: var(--text)">{{ row.feature }}</td>
              <td :class="row.rtx20 ? 'yes' : 'no'">{{ row.rtx20 ? '✓' : '—' }}</td>
              <td :class="row.rtx30 ? 'yes' : 'no'">{{ row.rtx30 ? '✓' : '—' }}</td>
              <td :class="row.rtx40 ? 'yes' : 'no'">{{ row.rtx40 ? '✓' : '—' }}</td>
              <td :class="row.rtx50 ? 'yes' : 'no'">{{ row.rtx50 ? '✓' : '—' }}</td>
              <td class="muted">{{ row.quadro }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="section-title">Things that trip people up</div>
    <div class="card-grid">
      <div v-for="note in compatibilityNotes" :key="note.title" class="info-card">
        <div class="card-icon green">{{ iconMap[note.icon] || '•' }}</div>
        <h3>{{ note.title }}</h3>
        <p>{{ note.text }}</p>
      </div>
    </div>
  </div>
</template>
