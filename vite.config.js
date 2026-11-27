import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Relative base keeps the built site working from any GitHub Pages path,
// including project pages like https://user.github.io/gpu-atlas/
export default defineConfig({
  base: './',
  plugins: [vue()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
