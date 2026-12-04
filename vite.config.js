import { defineConfig } from 'vite'
import { cpSync } from 'node:fs'

// PDFs live in files/ so links work both when index.html is opened
// directly and on the deployed site; copy them into the build output.
const copyFiles = {
  name: 'copy-files',
  closeBundle() {
    cpSync('files', 'dist/files', { recursive: true })
  }
}

export default defineConfig({
  base: '/personal_website/',
  plugins: [copyFiles],
  server: {
    open: true
  }
})
