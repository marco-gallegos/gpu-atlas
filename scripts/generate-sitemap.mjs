/**
 * Generate the single-page sitemap for the GitHub Pages deployment.
 * Run automatically by `npm run build`.
 */
import { writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const target = path.resolve(here, '../public/sitemap.xml')
const siteUrl = 'https://marco-gallegos.github.io/gpu-atlas/'
const lastmod = new Date().toISOString().slice(0, 10)

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`

await writeFile(target, xml, 'utf8')
console.log(`Wrote ${target}`)
