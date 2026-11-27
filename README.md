# GPU Atlas

An interactive Vue 3 comparison app for NVIDIA **GeForce GTX**, **Quadro / NVIDIA RTX workstation**, and **GeForce RTX** GPUs across every generation — from Fermi (2010) to Blackwell (2025). Built for both gaming and AI/ML decision-making.

**Live demo:** https://marco-gallegos.github.io/gpu-atlas/

## Features

- **88 GPUs** indexed across 22 generations and 10 architectures: Fermi, Kepler, Maxwell, Pascal, Tesla, Volta, Turing, Ampere, Ada Lovelace and Blackwell.
- **Search & filters** by model name, family, generation, architecture, compute capability or intended use.
- **Sortable comparison table** with gaming and AI index bars, CUDA cores, VRAM, bandwidth, clocks, TDP, compute capability and driver status.
- **GPU detail view** with full specifications, DLSS support, driver branch, compatibility notes and official/reference links.
- **Side-by-side comparison** of up to 6 cards, highlighting the best values.
- **Drivers & Compatibility** section covering Game Ready, Studio, RTX Enterprise and Legacy branches; support timeline; CUDA compute capability; precision matrix (FP32/FP16/BF16/FP8/FP4); and DLSS feature support.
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

Driver and compatibility information reflects NVIDIA branches in late 2026; exact version numbers change frequently, so the app links to official download pages. Maxwell, Pascal and Volta left the current Game Ready branch after 580.xx, with security updates scheduled through October 2028. Enterprise production branches (R535/R570/R580/R595/R620) are listed with the point releases observed in 2026.

## Dataset files

The Vue modules are the source of truth:

- `src/data/gpus.js` — 88 GPU records with specifications, relative indices and per-card source links.
- `src/data/drivers.js` — driver branches, lifecycle, compute capability, precision/DLSS matrices and references.
- `src/data/gpu-atlas.json` — standalone JSON export of the same dataset for non-Vue consumers.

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

## License / disclaimer

Independent comparison project; not affiliated with NVIDIA Corporation. All trademarks are the property of their respective owners.
