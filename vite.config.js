import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { book } from './src/holiday-book/bookData.js'

const fromRoot = (path) => fileURLToPath(new URL(path, import.meta.url))

// A mistyped filename would otherwise only surface as a blank page in the browser.
// Compares directory entries because macOS ignores case but the deploy build does not.
const checkBookPhotos = () => ({
  name: 'check-book-photos',
  apply: 'build',
  buildStart() {
    const available = new Set(readdirSync(fromRoot('./src/holiday-book/photos')))
    const missing = [book.cover, ...book.chapters.flatMap((chapter) => chapter.photos)]
      .map((photo) => photo.file)
      .filter((file) => !available.has(file))
    if (missing.length > 0) {
      this.error(`Listed in bookData.js but not in src/holiday-book/photos: ${missing.join(', ')}`)
    }
  },
})

export default defineConfig({
  plugins: [react(), checkBookPhotos()],
  base: '/',
  build: {
    rollupOptions: {
      // Each HTML entry is emitted at its own path, so GitHub Pages can serve
      // it directly without a 404 fallback.
      input: {
        main: fromRoot('./index.html'),
        holidayPhotoBook: fromRoot('./holiday-photo-book/index.html'),
      },
    },
  },
})
