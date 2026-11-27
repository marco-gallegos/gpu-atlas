<script setup>
import { datasetVersion, referenceLinks, methodology, driverSources, sourceLink } from '../data/drivers'
import { OFFICIAL, WIKI } from '../data/gpus'

const groups = ['Drivers', 'Lifecycle', 'Development', 'Technologies']
const officialSeries = [
  { label: 'GTX 400 series', url: OFFICIAL.gtx400 },
  { label: 'GTX 500 series', url: OFFICIAL.gtx500 },
  { label: 'GTX 600 series', url: OFFICIAL.gtx600 },
  { label: 'GTX 700 series', url: OFFICIAL.gtx700 },
  { label: 'GTX 900 series', url: OFFICIAL.gtx900 },
  { label: 'GTX 10 series', url: OFFICIAL.gtx10 },
  { label: 'GTX 16 series', url: OFFICIAL.gtx16 },
  { label: 'RTX 20 series', url: OFFICIAL.rtx20 },
  { label: 'RTX 30 series', url: OFFICIAL.rtx30 },
  { label: 'RTX 40 series', url: OFFICIAL.rtx40 },
  { label: 'RTX 50 series', url: OFFICIAL.rtx50 },
  { label: 'Quadro workstations', url: OFFICIAL.quadro },
  { label: 'NVIDIA RTX workstations', url: OFFICIAL.rtxA },
]
const wikiPages = [
  { label: 'GeForce 400 series', url: WIKI.gtx400 },
  { label: 'GeForce 500 series', url: WIKI.gtx500 },
  { label: 'GeForce 600 series', url: WIKI.gtx600 },
  { label: 'GeForce 700 series', url: WIKI.gtx700 },
  { label: 'GeForce 900 series', url: WIKI.gtx900 },
  { label: 'GeForce 10 series', url: WIKI.gtx10 },
  { label: 'GeForce 16 series', url: WIKI.gtx16 },
  { label: 'RTX 20 series', url: WIKI.rtx20 },
  { label: 'RTX 30 series', url: WIKI.rtx30 },
  { label: 'RTX 40 series', url: WIKI.rtx40 },
  { label: 'RTX 50 series', url: WIKI.rtx50 },
  { label: 'Quadro', url: WIKI.quadro },
]
</script>

<template>
  <div>
    <div class="page-intro">
      <h2>References &amp; methodology</h2>
      <p>Every card in the atlas links back to an official NVIDIA product page and a published specification table. Driver facts are a {{ datasetVersion }} snapshot; the source registry below records the type, date and confidence of every claim.</p>
    </div>

    <div class="data-section">
      <h3>How the scores work</h3>
      <ol class="method-list">
        <li v-for="m in methodology" :key="m">{{ m }}</li>
      </ol>
    </div>

    <div class="data-section" v-for="group in groups" :key="group">
      <h3>{{ group }} links</h3>
      <div class="link-grid">
        <a v-for="link in referenceLinks.filter(l => l.group === group)" :key="link.title" class="link-card" :href="link.url" target="_blank" rel="noopener">
          <span class="arrow">↗</span>
          <span class="group-tag">{{ link.group }}</span>
          <strong>{{ link.title }}</strong>
          <span class="desc">{{ link.desc }}</span>
        </a>
      </div>
    </div>

    <div class="data-section">
      <h3>Driver dataset source registry</h3>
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

    <div class="data-section">
      <h3>Official NVIDIA product pages</h3>
      <div class="link-grid">
        <a v-for="link in officialSeries" :key="link.label" class="link-card" :href="link.url" target="_blank" rel="noopener">
          <span class="arrow">↗</span>
          <strong>{{ link.label }}</strong>
        </a>
      </div>
    </div>

    <div class="data-section">
      <h3>Published specification tables (Wikipedia)</h3>
      <div class="link-grid">
        <a v-for="link in wikiPages" :key="link.label" class="link-card" :href="link.url" target="_blank" rel="noopener">
          <span class="arrow">↗</span>
          <strong>{{ link.label }}</strong>
        </a>
      </div>
    </div>
  </div>
</template>
