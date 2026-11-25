import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/personal_website/',
  server: {
    open: true
  },
  build: {
    rollupOptions: {
      // Build every page, not just index.html
      input: {
        main: resolve(__dirname, 'index.html'),
        writing: resolve(__dirname, 'writing.html'),
        paper: resolve(__dirname, 'paper.html')
      }
    }
  }
})
