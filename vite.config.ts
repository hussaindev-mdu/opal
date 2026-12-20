import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves a project site from https://<user>.github.io/<REPO_NAME>/
// Set REPO_NAME in your environment (or the CI workflow) to match the repo.
// Falls back to '/' for local dev when unset.
const repoName = process.env.REPO_NAME ?? 'opal'
const base = process.env.BASE_PATH ?? `/${repoName}/`

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    target: 'es2019',
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        // Keep three.js out of the main bundle; it is only needed by the hero.
        manualChunks(id) {
          if (id.includes('node_modules/three') || id.includes('@react-three')) return 'three'
          if (id.includes('node_modules/framer-motion')) return 'motion'
          return undefined
        },
      },
    },
  },
})
