import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      // figma-assets/ is written by external asset-download tooling; watching
      // locked files there crashes Vite's watcher on Windows (EBUSY).
      ignored: ['**/public/figma-assets/**'],
    },
  },
})
