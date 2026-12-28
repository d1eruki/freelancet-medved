import { structurePlugin } from '@d1eruki/content-manifest/vite-plugin'
import media from './src/content/media.json' with { type: 'json' }
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { optimizeImagesPlugin } from './scripts/vite/optimize-images-plugin.mjs'
import { optimizeModelsPlugin } from './scripts/vite/optimize-models-plugin.mjs'

// Only import the assets named in the map. A shared source can belong to independent slots.
function siteMedia() {
  const id = 'virtual:site-media'
  return {
    name: 'site-media',
    resolveId(source) {
      if (source === id) return '\0' + id
    },
    load(source) {
      if (source !== '\0' + id) return
      const images = Object.entries(media.assets)
      const responsive = new Set(media.responsive)
      const imports = images.map(([key, file], i) => {
        if (!/^src\/assets\/(?:[\w-]+\/)*[\w.-]+\.(?:png|jpe?g|webp|avif)$/i.test(file)) {
          this.error(`Invalid image path for ${key}`)
        }
        const query = responsive.has(key) && !file.endsWith('.avif') ? '?responsive' : ''
        return `import image${i} from ${JSON.stringify('/' + file + query)}`
      })
      const slots = images.map(([key], i) => `${JSON.stringify(key)}: image${i}`)
      return imports.join('\n') + '\nexport default {' + slots.join(',') + '}'
    },
  }
}

export default defineConfig(() => {
  return {
    server: { host: true },
    base: process.env.SITE_BASE || '/freelancet-medved/',
    plugins: [
      structurePlugin(),
      siteMedia(),
      optimizeImagesPlugin(),
      optimizeModelsPlugin(),
      vue({
        features: { componentIdGenerator: 'filepath' },
      }),
      tailwindcss(),
    ],
    build: { sourcemap: false },
  }
})
