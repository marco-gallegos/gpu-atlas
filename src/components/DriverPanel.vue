<script setup>
import {
  datasetVersion,
  driverBranches,
  linuxUbuntuDrivers,
  linuxUbuntuSteps,
  currentReleases,
  enterpriseBranchHistory,
  branchHistory,
  dataCenterBranches,
  dataCenterMatrix,
  dataCenterApiSupport,
  legacyCutovers,
  perGpuBranchMap,
  supportTimeline,
  computeCapability,
  cudaCompatibility,
  precisionMatrix,
  graphicsApiMatrix,
  interconnectMatrix,
  dlssMatrix,
  frameworkMatrix,
  compatibilityNotes,
  driverSources,
  sourcesFor,
  sourceLink,
} from '../data/drivers'

const iconMap = { rt: '◎', driver: '⚙', cuda: '▦', vram: '▤', power: '⚡' }
const linuxAlertSources = sourcesFor({ sources: ['legacyLinux3142', 'nvLinux580Readme', 'ubuntuPkg580'] })

function sourceTitle(source) {
  return [source.type, source.date !== '—' ? `Published ${source.date}` : '', source.note]
    .filter(Boolean)
    .join(' · ')
}
</script>

<template>
  <div>
    <div class="page-intro">
      <h2>Driver branches &amp; compatibility</h2>
      <p>
        Which driver branch supports your GPU, what that means for gaming / CUDA / AI, and
        where each claim came from. Snapshot: <strong>{{ datasetVersion }}</strong> — exact
        point releases change constantly, so follow the official links for the latest build.
      </p>
    </div>

    <div class="linux-alert">
      <h3>Ubuntu / Linux: newest is not always supported</h3>
      <p>
        <strong>Quadro P620 example:</strong> GP107 is Pascal (compute capability 6.1). NVIDIA states that Linux
        <strong>580.* is the last driver series for Pascal</strong>, so a newer Ubuntu package such as 590, 595,
        610, 615 or 620 will not drive it. Pin to the 580 legacy branch instead of chasing the latest version.
      </p>
      <ol class="linux-steps">
        <li v-for="step in linuxUbuntuSteps" :key="step.title">
          <strong>{{ step.title }}:</strong> {{ step.text }}
          <code v-if="step.cmd">{{ step.cmd }}</code>
        </li>
      </ol>
      <div class="source-links">
        <a v-for="s in linuxAlertSources" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a>
      </div>
    </div>

    <div class="section-title">Ubuntu / Linux driver tracks</div>
    <div class="card-grid">
      <a v-for="track in linuxUbuntuDrivers" :key="track.id" class="info-card" :href="track.url" target="_blank" rel="noopener" style="color: inherit">
        <div class="card-icon" :class="track.color">⚙</div>
        <h3>{{ track.name }}</h3>
        <span class="badge" :class="`badge-${track.badgeTone}`">{{ track.badge }}</span>
        <p style="margin-top: 10px">{{ track.focus }}</p>
        <p><strong style="color: var(--text-muted)">Current:</strong> {{ track.current }} <span class="dim">({{ track.currentDate }})</span></p>
        <p><strong style="color: var(--text-muted)">Audience:</strong> {{ track.audience }}</p>
        <p><strong style="color: var(--text-muted)">Lifecycle:</strong> {{ track.lifecycle }}</p>
        <ul><li v-for="p in track.pros" :key="p">✓ {{ p }}</li></ul>
        <div class="source-links" @click.stop>
          <a v-for="s in sourcesFor(track)" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a>
        </div>
      </a>
    </div>

    <div class="section-title">Driver branches at a glance</div>
    <div class="card-grid">
      <a v-for="branch in driverBranches" :key="branch.id" class="info-card" :href="branch.url" target="_blank" rel="noopener" style="color: inherit">
        <div class="card-icon" :class="branch.color">⚙</div>
        <h3>{{ branch.name }}</h3>
        <span class="badge" :class="`badge-${branch.color === 'violet' ? 'enterprise' : branch.color === 'amber' ? 'legacy' : 'current'}`">{{ branch.badge }}</span>
        <p style="margin-top: 10px">{{ branch.focus }}</p>
        <p><strong style="color: var(--text-muted)">Current:</strong> {{ branch.current }} <span class="dim">({{ branch.currentDate }})</span></p>
        <p><strong style="color: var(--text-muted)">Audience:</strong> {{ branch.audience }}</p>
        <p><strong style="color: var(--text-muted)">Cadence:</strong> {{ branch.cadence }}</p>
        <ul><li v-for="p in branch.pros" :key="p">✓ {{ p }}</li></ul>
        <div class="source-links" @click.stop>
          <a v-for="s in sourcesFor(branch)" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a>
        </div>
      </a>
    </div>

    <div class="data-section">
      <h3>Current releases in this snapshot</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Track</th><th>Version</th><th>Date</th><th>Note</th><th>Sources</th></tr></thead>
          <tbody>
            <tr v-for="row in currentReleases" :key="row.track">
              <td style="color: var(--text)">{{ row.track }}</td>
              <td class="mono">{{ row.version }}</td>
              <td class="mono muted">{{ row.date }}</td>
              <td class="muted">{{ row.note }}</td>
              <td><span class="source-links"><a v-for="s in sourcesFor(row)" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a></span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="data-section">
      <h3>Support timeline by architecture</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Architecture</th><th>Years</th><th>Status</th><th>Driver branch</th><th>Notes</th><th>Sources</th></tr></thead>
          <tbody>
            <tr v-for="row in supportTimeline" :key="row.arch">
              <td class="mono" style="color: var(--text)">{{ row.arch }}</td>
              <td class="mono muted">{{ row.years }}</td>
              <td><span class="status-pill" :class="row.status.toLowerCase().replace(/[^a-z]+/g, '')">{{ row.status }}</span></td>
              <td class="mono">{{ row.branch }}</td>
              <td class="muted">{{ row.note }}</td>
              <td><span class="source-links"><a v-for="s in sourcesFor(row)" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a></span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="data-section">
      <h3>Enterprise / Quadro point releases</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Branch</th><th>Update</th><th>Version</th><th>Released</th><th>NVIDIA</th><th>Sources</th></tr></thead>
          <tbody>
            <tr v-for="row in enterpriseBranchHistory" :key="row.branch + row.update">
              <td class="mono" style="color: var(--text)">{{ row.branch }}</td>
              <td class="mono muted">{{ row.update }}</td>
              <td class="mono">{{ row.version }}</td>
              <td class="mono muted">{{ row.released }}</td>
              <td><a :href="row.url" target="_blank" rel="noopener">Details ↗</a></td>
              <td><span class="source-links"><a v-for="s in sourcesFor(row)" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a></span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="data-section">
      <h3>Branch lifecycle summary</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Branch</th><th>First</th><th>Latest</th><th>Lifecycle</th><th>Role</th><th>Sources</th></tr></thead>
          <tbody>
            <tr v-for="row in branchHistory" :key="row.branch">
              <td class="mono" style="color: var(--text)">{{ row.branch }}</td>
              <td class="mono muted">{{ row.first }}</td>
              <td class="mono">{{ row.latest }} <span class="dim">({{ row.latestDate }})</span></td>
              <td>{{ row.lifecycle }}</td>
              <td class="muted">{{ row.role }}</td>
              <td><span class="source-links"><a v-for="s in sourcesFor(row)" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a></span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="data-section">
      <h3>Data center branch types</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Branch</th><th>Cadence</th><th>Support duration</th><th>Updates</th><th>Use case</th><th>Sources</th></tr></thead>
          <tbody>
            <tr v-for="row in dataCenterBranches" :key="row.branch">
              <td class="mono" style="color: var(--text)">{{ row.branch }} · {{ row.name }}</td>
              <td>{{ row.cadence }}</td>
              <td>{{ row.support }}</td>
              <td>{{ row.update }}</td>
              <td class="muted">{{ row.use }}</td>
              <td><span class="source-links"><a v-for="s in sourcesFor(row)" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a></span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="data-table" style="margin-top: 12px">
        <table>
          <thead><tr><th>Active data center branch</th><th>Type</th><th>EOL</th><th>CUDA 13</th><th>Forward-compat package</th><th>Sources</th></tr></thead>
          <tbody>
            <tr v-for="row in dataCenterMatrix" :key="row.branch">
              <td class="mono" style="color: var(--text)">{{ row.branch }}</td>
              <td>{{ row.kind }}</td>
              <td class="mono">{{ row.eol }}</td>
              <td>{{ row.cuda }}</td>
              <td>{{ row.forwardCompat }}</td>
              <td><span class="source-links"><a v-for="s in sourcesFor(row)" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a></span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="dim" style="font-size: 12px; margin-top: 8px">
        R620 APIs: {{ dataCenterApiSupport.apis.join(' · ') }}. {{ dataCenterApiSupport.caveat }}
        <a :href="sourcesFor(dataCenterApiSupport)[0]?.url" target="_blank" rel="noopener">Source ↗</a>
      </p>
    </div>

    <div class="data-section">
      <h3>Legacy cutovers</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Architecture</th><th>Consumer</th><th>Workstation</th><th>Last CUDA</th><th>Security until</th><th>Note</th><th>Sources</th></tr></thead>
          <tbody>
            <tr v-for="row in legacyCutovers" :key="row.arch">
              <td style="color: var(--text)">{{ row.arch }}</td>
              <td class="mono">{{ row.consumer }}</td>
              <td class="mono">{{ row.workstation }}</td>
              <td class="muted">{{ row.lastCuda }}</td>
              <td class="mono">{{ row.securityUntil }}</td>
              <td class="muted">{{ row.note }}</td>
              <td><span class="source-links"><a v-for="s in sourcesFor(row)" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a></span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="data-section">
      <h3>Per-GPU-series branch mapping</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>GPU series</th><th>Branch</th><th>Final / current version</th><th>Date</th><th>Status</th><th>Sources</th></tr></thead>
          <tbody>
            <tr v-for="row in perGpuBranchMap" :key="row.gpuSeries">
              <td style="color: var(--text)">{{ row.gpuSeries }}</td>
              <td class="mono">{{ row.branch }}</td>
              <td class="mono">{{ row.finalVersion }}</td>
              <td class="mono muted">{{ row.date }}</td>
              <td><span class="status-pill" :class="row.status">{{ row.status }}</span></td>
              <td><span class="source-links"><a v-for="s in sourcesFor(row)" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a></span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="data-section">
      <h3>CUDA toolkit → minimum driver</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Toolkit</th><th>Minimum driver</th><th>Notes</th><th>Sources</th></tr></thead>
          <tbody>
            <tr v-for="row in cudaCompatibility" :key="row.toolkit">
              <td class="mono" style="color: var(--text)">{{ row.toolkit }}</td>
              <td class="mono">{{ row.minimumDriver }}</td>
              <td class="muted">{{ row.note }}</td>
              <td><span class="source-links"><a v-for="s in sourcesFor(row)" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a></span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="data-section">
      <h3>CUDA compute capability — AI framework compatibility</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Compute capability</th><th>Architecture</th><th>Example GPUs</th><th>Framework support</th><th>Last CUDA</th><th>Status</th><th>Sources</th></tr></thead>
          <tbody>
            <tr v-for="row in computeCapability" :key="row.cc">
              <td class="mono" style="color: var(--text)">sm_{{ row.cc.replace(/[\s/]/g, '') }}</td>
              <td>{{ row.arch }}</td>
              <td class="muted">{{ row.examples }}</td>
              <td>{{ row.frameworks }}</td>
              <td class="mono">{{ row.lastCuda }}</td>
              <td><span class="status-pill" :class="row.status">{{ row.status }}</span></td>
              <td><span class="source-links"><a v-for="s in sourcesFor(row)" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a></span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="dim" style="font-size: 12px; margin-top: 8px">Verify the exact compute capability of your GPU at <a href="https://developer.nvidia.com/cuda-gpus" target="_blank" rel="noopener">developer.nvidia.com/cuda-gpus ↗</a></p>
    </div>

    <div class="data-section">
      <h3>Graphics API / ray tracing / DLSS by architecture</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Architecture</th><th>DirectX</th><th>Vulkan</th><th>OpenGL</th><th>Ray tracing</th><th>DLSS</th><th>Status</th><th>Sources</th></tr></thead>
          <tbody>
            <tr v-for="row in graphicsApiMatrix" :key="row.arch">
              <td style="color: var(--text); font-weight: 600">{{ row.arch }}</td>
              <td class="mono">{{ row.dx }}</td>
              <td class="mono">{{ row.vk }}</td>
              <td class="mono">{{ row.gl }}</td>
              <td>{{ row.rt }}</td>
              <td>{{ row.dlss }}</td>
              <td><span class="status-pill" :class="row.status">{{ row.status }}</span></td>
              <td><span class="source-links"><a v-for="s in sourcesFor(row)" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a></span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="dim" style="font-size: 12px; margin-top: 8px">DirectX feature levels are API capabilities, not guaranteed performance. An &ldquo;—&rdquo; in an API column means no usable official matrix was available; treat it as unverified rather than a definitive no.</p>
    </div>

    <div class="data-section">
      <h3>Precision support matrix</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Architecture</th><th>CC</th><th>FP32</th><th>FP16</th><th>TF32</th><th>BF16</th><th>FP8</th><th>FP6</th><th>FP4</th><th>INT8</th><th>Tensor cores</th><th>Sources</th></tr></thead>
          <tbody>
            <tr v-for="row in precisionMatrix" :key="row.arch">
              <td style="color: var(--text); font-weight: 600">{{ row.arch }}</td>
              <td class="mono">{{ row.cc }}</td>
              <td class="mono">{{ row.fp32 }}</td>
              <td class="mono">{{ row.fp16 }}</td>
              <td class="mono">{{ row.tf32 }}</td>
              <td class="mono">{{ row.bf16 }}</td>
              <td class="mono">{{ row.fp8 }}</td>
              <td class="mono">{{ row.fp6 }}</td>
              <td class="mono">{{ row.fp4 }}</td>
              <td class="mono">{{ row.int8 }}</td>
              <td>{{ row.tensor }}</td>
              <td><span class="source-links"><a v-for="s in sourcesFor(row)" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a></span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="data-section">
      <h3>SLI / NVLink</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Architecture</th><th>SLI</th><th>NVLink</th><th>Note</th><th>Confidence</th><th>Sources</th></tr></thead>
          <tbody>
            <tr v-for="row in interconnectMatrix" :key="row.arch">
              <td style="color: var(--text)">{{ row.arch }}</td>
              <td>{{ row.sli }}</td>
              <td>{{ row.nvlink }}</td>
              <td class="muted">{{ row.note }}</td>
              <td><span class="status-pill" :class="row.confidence === 'high' ? 'supported' : 'legacy'">{{ row.confidence }}</span></td>
              <td><span class="source-links"><a v-for="s in sourcesFor(row)" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a></span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="data-section">
      <h3>DLSS feature support</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Feature</th><th>RTX 20</th><th>RTX 30</th><th>RTX 40</th><th>RTX 50</th><th>Workstation RTX</th><th>Note</th><th>Sources</th></tr></thead>
          <tbody>
            <tr v-for="row in dlssMatrix" :key="row.feature">
              <td style="color: var(--text)">{{ row.feature }}</td>
              <td :class="row.rtx20 ? 'yes' : 'no'">{{ row.rtx20 ? '✓' : '—' }}</td>
              <td :class="row.rtx30 ? 'yes' : 'no'">{{ row.rtx30 ? '✓' : '—' }}</td>
              <td :class="row.rtx40 ? 'yes' : 'no'">{{ row.rtx40 ? '✓' : '—' }}</td>
              <td :class="row.rtx50 ? 'yes' : 'no'">{{ row.rtx50 ? '✓' : '—' }}</td>
              <td class="muted">{{ row.quadro }}</td>
              <td class="muted">{{ row.note }}</td>
              <td><span class="source-links"><a v-for="s in sourcesFor(row)" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a></span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="data-section">
      <h3>AI framework support</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>Framework</th><th>Current in snapshot</th><th>CUDA builds</th><th>Minimum CC</th><th>Precision notes</th><th>Sources</th></tr></thead>
          <tbody>
            <tr v-for="row in frameworkMatrix" :key="row.framework">
              <td style="color: var(--text)">{{ row.framework }}</td>
              <td>{{ row.current }}</td>
              <td class="muted">{{ row.cuda }}</td>
              <td>{{ row.minimumCc }}</td>
              <td class="muted">{{ row.precision }}</td>
              <td><span class="source-links"><a v-for="s in sourcesFor(row)" :key="s.id" :href="s.url" target="_blank" rel="noopener" :title="sourceTitle(s)">{{ s.short }} ↗</a></span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="data-section">
      <h3>Source registry &amp; confidence</h3>
      <div class="data-table">
        <table>
          <thead><tr><th>ID</th><th>Source</th><th>Type</th><th>Published</th><th>Confidence</th><th>Note</th></tr></thead>
          <tbody>
            <tr v-for="source in driverSources" :key="source.id">
              <td class="mono muted">{{ source.id }}</td>
              <td><a :href="sourceLink(source)" target="_blank" rel="noopener">{{ source.short }} ↗</a></td>
              <td>{{ source.type }}</td>
              <td class="mono muted">{{ source.date || '—' }}</td>
              <td><span class="status-pill" :class="source.confidence === 'high' ? 'supported' : source.confidence === 'medium' ? 'legacy' : 'discontinued'">{{ source.confidence }}</span></td>
              <td class="muted">{{ source.note || '—' }}</td>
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
