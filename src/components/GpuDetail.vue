<script setup>
import { computed } from 'vue'
import { formatNumber, OFFICIAL, WIKI, DRIVER_LINKS, gpuDriverSources } from '../data/gpus'
import { sourceLink } from '../data/driverSources.js'

const props = defineProps({ gpu: { type: Object, required: true } })
const emit = defineEmits(['close'])

function familyClass(family) {
  if (family.includes('Workstation')) return 'badge-workstation'
  if (family.includes('RTX')) return 'badge-rtx'
  if (family.includes('Quadro')) return 'badge-quadro'
  return 'badge-gtx'
}

const specs = computed(() => [
  ['Architecture', props.gpu.arch],
  ['Generation', props.gpu.generation],
  ['Released', props.gpu.released],
  ['Launch MSRP', props.gpu.price ? `$${props.gpu.price}` : '—'],
  ['Process', typeof props.gpu.process === 'number' ? `${props.gpu.process} nm` : props.gpu.process],
  ['Bus interface', props.gpu.pcie],
  ['CUDA cores', formatNumber(props.gpu.cuda)],
  ['TMUs', formatNumber(props.gpu.tmu)],
  ['ROPs', formatNumber(props.gpu.rop)],
  ['RT cores', props.gpu.rt ? formatNumber(props.gpu.rt) : '—'],
  ['Tensor cores', props.gpu.tensor ? `${formatNumber(props.gpu.tensor)} (${props.gpu.tensorGen})` : '—'],
  ['Boost clock', props.gpu.boost ? `${props.gpu.boost} MHz` : '—'],
  ['VRAM', props.gpu.vram ? `${props.gpu.vram} GB ${props.gpu.memType}` : '—'],
  ['Memory bus', props.gpu.bus ? `${props.gpu.bus}-bit` : '—'],
  ['Bandwidth', props.gpu.bandwidth ? `${props.gpu.bandwidth} GB/s` : '—'],
  ['ECC memory', props.gpu.ecc ? 'Yes' : 'No'],
  ['FP32', props.gpu.fp32 ? `${props.gpu.fp32} TFLOPS` : '—'],
  ['FP16', props.gpu.fp16 ? `${props.gpu.fp16} TFLOPS` : '—'],
  ['FP64', props.gpu.fp64 ? `${props.gpu.fp64} TFLOPS` : '—'],
  ['Tensor throughput', props.gpu.tensorTF ? `${props.gpu.tensorTF} TFLOPS` : '—'],
  ['TDP', props.gpu.tdp ? `${props.gpu.tdp} W` : '—'],
  ['Compute capability', props.gpu.cc],
  ['DirectX', props.gpu.dx],
  ['OpenGL', props.gpu.gl],
  ['Vulkan', props.gpu.vk],
  ['DLSS', props.gpu.dlss],
  ['NVLink', props.gpu.nvlink ? 'Yes' : 'No'],
])

const driverUrl = computed(() => {
  if (props.gpu.links?.driver) return props.gpu.links.driver
  if (['legacy', 'discontinued'].includes(props.gpu.driverStatus)) return DRIVER_LINKS.legacy
  if (props.gpu.driverStatus === 'enterprise' || props.gpu.family.includes('Workstation')) return DRIVER_LINKS.enterprise
  return DRIVER_LINKS.gameReady
})
const driverSourceLinks = computed(() => gpuDriverSources(props.gpu))
</script>

<template>
  <div class="modal-backdrop" @click.self="emit('close')">
    <div class="modal" role="dialog" aria-modal="true" :aria-label="`${gpu.name} details`">
      <div class="modal-head">
        <div>
          <span class="badge" :class="familyClass(gpu.family)">{{ gpu.family }}</span>
          <h2>{{ gpu.name }}</h2>
          <div class="meta-line">
            <span>{{ gpu.arch }} · {{ gpu.generation }} generation</span>
            <span>·</span>
            <span>Released {{ gpu.released }}</span>
            <span v-if="gpu.price">· ${{ gpu.price }} MSRP</span>
          </div>
        </div>
        <button class="close-btn" @click="emit('close')" aria-label="Close details">×</button>
      </div>

      <div class="score-hero">
        <div class="score-card gaming">
          <div class="label">Gaming index <span class="dim">(4090 = 100)</span></div>
          <div class="value">{{ gpu.gaming }}<small> / 133</small></div>
          <div class="track"><i :style="{ width: Math.min(gpu.gaming / 133 * 100, 100) + '%' }" /></div>
        </div>
        <div class="score-card ai">
          <div class="label">AI index <span class="dim">(5090 = 100)</span></div>
          <div class="value">{{ gpu.ai }}<small> / 100</small></div>
          <div class="track"><i :style="{ width: gpu.ai + '%' }" /></div>
        </div>
      </div>

      <div class="section-title">Full specifications</div>
      <div class="spec-grid">
        <div v-for="([k, v], i) in specs" :key="i" class="spec-item">
          <span class="k">{{ k }}</span>
          <span class="v">{{ v }}</span>
        </div>
      </div>

      <template v-if="gpu.dlssNote">
        <div class="section-title">DLSS support</div>
        <div class="note-box">{{ gpu.dlssNote }}</div>
      </template>

      <div class="section-title">Driver &amp; compatibility</div>
      <div class="note-box">
        <strong>{{ gpu.driverLabel }}</strong><br />
        <span class="mono">{{ gpu.driverBranch }} · {{ gpu.driverVersion }}</span>
        <span v-if="gpu.driverDate && gpu.driverDate !== '—'" class="dim"> ({{ gpu.driverDate }})</span><br />
        Compute capability {{ gpu.cc }} · {{ gpu.rayTracing ? 'Hardware ray tracing: Yes' : 'Hardware ray tracing: No' }}
        <span v-if="gpu.ecc"> · ECC VRAM</span><span v-if="gpu.nvlink"> · NVLink</span>
        <div v-if="gpu.linuxDriverNote" class="linux-detail-note"><strong>Ubuntu / Linux:</strong> {{ gpu.linuxDriverNote }}</div>
        <div v-if="driverSourceLinks.length" class="source-links" style="margin-top: 8px">
          <a v-for="source in driverSourceLinks" :key="source.id" :href="sourceLink(source)" target="_blank" rel="noopener" :title="`${source.type} · ${source.date} · ${source.confidence}`">{{ source.short }} ↗</a>
        </div>
      </div>

      <template v-if="gpu.use.length">
        <div class="section-title">Best suited for</div>
        <div class="use-tags"><span v-for="u in gpu.use" :key="u" class="use-tag">{{ u }}</span></div>
      </template>

      <template v-if="gpu.note">
        <div class="section-title">Notable</div>
        <div class="note-box">{{ gpu.note }}</div>
      </template>

      <div class="section-title">Official &amp; reference links</div>
      <div class="link-row">
        <a v-if="gpu.links.official" class="btn btn-sm" :href="gpu.links.official" target="_blank" rel="noopener">NVIDIA product page ↗</a>
        <a v-if="gpu.links.spec || (gpu.wikiSeries && WIKI[gpu.wikiSeries])" class="btn btn-sm" :href="gpu.links.spec || WIKI[gpu.wikiSeries]" target="_blank" rel="noopener">Specification table ↗</a>
        <a v-if="gpu.links.arch && gpu.links.arch !== 'undefined'" class="btn btn-sm" :href="gpu.links.arch" target="_blank" rel="noopener">{{ gpu.arch }} architecture ↗</a>
        <a class="btn btn-sm" :href="driverUrl" target="_blank" rel="noopener">Download driver ↗</a>
        <a class="btn btn-sm" :href="DRIVER_LINKS.cudaGpus" target="_blank" rel="noopener">CUDA GPUs list ↗</a>
      </div>
    </div>
  </div>
</template>
