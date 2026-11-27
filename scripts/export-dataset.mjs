/**
 * Export the Vue data modules as a standalone JSON file for non-Vue consumers.
 * Run with: npm run export:data
 */
import { writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

import * as gpuData from '../src/data/gpus.js'
import * as driverData from '../src/data/drivers.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const target = path.resolve(here, '../src/data/gpu-atlas.json')

const modules = { ...gpuData, ...driverData }
const data = {}
for (const [key, value] of Object.entries(modules)) {
  if (typeof value === 'function') continue
  if (value === undefined) continue
  data[key] = value
}

const payload = {
  name: 'GPU Atlas',
  description: 'NVIDIA GeForce GTX / RTX and Quadro / RTX workstation comparison dataset',
  generated: new Date().toISOString(),
  gpuCount: gpuData.gpus.length,
  ...data,
}

await writeFile(target, `${JSON.stringify(payload, null, 2)}\n`, 'utf8')
console.log(`Wrote ${target} (${payload.gpuCount} GPUs, ${driverData.driverSources.length} sources)`)
