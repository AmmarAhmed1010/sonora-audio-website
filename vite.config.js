import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { authPlugin } from './server/auth-plugin.mjs'

export default defineConfig(({ mode }) => {
  return {
  plugins: [authPlugin(), react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'scroll-motion', test: /[\\/]node_modules[\\/](gsap|lenis)[\\/]/ },
            { name: 'interface-motion', test: /[\\/]node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/ },
          ],
        },
      },
    },
  },
  }
})
