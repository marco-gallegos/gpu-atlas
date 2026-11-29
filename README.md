# GPU Atlas

An interactive Vue 3 comparison app for NVIDIA **GeForce GTX**, **Quadro / NVIDIA RTX workstation**, and **GeForce RTX** GPUs across every generation — from Fermi (2010) to Blackwell (2025). Built for both gaming and AI/ML decision-making.

**Live demo:** https://marco-gallegos.github.io/gpu-atlas/

## Features

- **90 GPUs** indexed across 22 generations and 10 architectures: Fermi, Kepler, Maxwell, Pascal, Tesla, Volta, Turing, Ampere, Ada Lovelace and Blackwell (including the GeForce GTX 1630).
- **Search & filters** by model name, family, generation, architecture, compute capability or intended use. Search opens a focused dialog (bottom sheet on phones) with popular suggestions and a live match count; submitting scrolls straight to the results. It is token-based and punctuation-tolerant, so `1630`, `gtx 1630` and `gtx-1630` all work.
- **Sortable comparison table** with gaming and AI index bars, CUDA cores, VRAM, bandwidth, clocks, TDP, compute capability and driver status. Below 900 px, CSS turns each row into a labelled card with a scrollable sort strip — no duplicate mobile component, following the [CSS-Tricks responsive-table pattern](https://css-tricks.com/responsive-data-tables/).
- **GPU detail view** with full specifications, DLSS support, driver branch, compatibility notes and official/reference links.
- **Side-by-side comparison** of up to 6 cards, highlighting the best values, with an **Auto / Thin / Horizontal / Full** layout selector. Auto switches to the compact thin table on small landscape screens; Horizontal puts one GPU per row; Full preserves the detailed desktop table.
- **Drivers & Compatibility** section covering Game Ready, Studio, RTX Enterprise and Legacy branches; Ubuntu / Linux guidance (including the Quadro P620 Pascal → 580 branch cutover); support timeline; CUDA compute capability; precision matrix (FP32/FP16/BF16/FP8/FP4); and DLSS feature support.
- **References & methodology** with official NVIDIA product pages, specification tables, driver downloads and AI framework setup guides.

## Scoring methodology

- **Gaming index** — curated relative raster-performance guide at 1440p Ultra, normalised so RTX 4090 = 100. Does not include DLSS frame generation.
- **AI index** — curated relative-throughput guide normalised so RTX 5090 = 100. Weights tensor-core generation, supported precisions (FP16/BF16/FP8/FP4), FP32 throughput and VRAM capacity.

These are comparative guides, not measured FPS or benchmark results. Real-world performance depends on the game/model, CPU, cooling, driver version and other factors.

## Research sources

- NVIDIA official product pages and specification sheets
- Wikipedia specification tables for each GeForce / Quadro generation
- NVIDIA CUDA GPUs table, CUDA release notes and driver documentation
- TechPowerUp GPU database (relative performance cross-check)

Driver and compatibility information is a dated 2026-11-27 snapshot; exact version numbers change frequently, so the app links to official download pages. Fermi ends at R390, Kepler at R470, and Maxwell/Pascal/Volta at R580 (security updates through October 2028). On Linux, 580.* is the last Maxwell/Pascal/Volta series, so Ubuntu users with a Pascal workstation card such as the Quadro P620 should pin `nvidia-driver-580` rather than install a newer branch. Enterprise branches (R535/R570/R580/R595/R620), data center NFB/PB/LTSB lifecycles, CUDA minimums, precision support and framework requirements are included. Every branch, version, lifecycle date and compatibility row carries source IDs that resolve to URLs, publisher dates, source types and confidence ratings.

## Dataset files

The Vue modules are the source of truth:

- `src/data/gpus.js` — 90 GPU records with specifications, relative indices, derived per-card driver mappings (including Linux notes for legacy cards) and source links.
- `src/data/drivers.js` — driver branches, lifecycle, compute capability, precision/DLSS/API/framework matrices and references.
- `src/data/driverSources.js` — provenance registry (URL, source type, publisher date, confidence) for every driver fact.
- `src/data/gpu-atlas.json` — standalone JSON export of the same dataset for non-Vue consumers. Regenerate with `npm run export:data`.

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
npm run preview  # preview built site
```

Node.js 20+ recommended.

## Deployment

GitHub Actions (`.github/workflows/deploy-pages.yml`) builds the app and deploys `dist/` to GitHub Pages on every push to `main` or `master`. The Vite config uses `base: './'` so relative asset paths work from the project subpath.

## Search engine indexing

The site ships `robots.txt` and a single-URL `sitemap.xml` in `public/`. `npm run build` regenerates the sitemap with the current date before Vite copies both files into `dist/`.

To submit the site to Google:

1. Open [Google Search Console](https://search.google.com/search-console/) and add a **URL prefix** property for `https://marco-gallegos.github.io/gpu-atlas/`.
2. Verify ownership. Because the repo is public on the same GitHub account, the **GitHub** verification method is usually easiest; otherwise use the HTML file or DNS method.
3. Open **Sitemaps**, enter `sitemap.xml`, and submit. The full URL is `https://marco-gallegos.github.io/gpu-atlas/sitemap.xml`.
4. Use **URL Inspection** on the homepage and click **Request indexing** for the first submission.
5. Check **Pages** and **Robots.txt** reports after a few days. Indexing is not instant.

> Note: GPU Atlas is a client-rendered single-page app. Google can render Vue, but only the initial Compare tab is present in the served HTML. The Drivers and References tabs become visible after user interaction; add server-side rendering or pre-rendering if you need every tab's text indexed independently.

## License / disclaimer

Independent comparison project; not affiliated with NVIDIA Corporation. All trademarks are the property of their respective owners.
