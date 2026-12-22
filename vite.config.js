import { resolveContent } from '@d1eruki/content-manifest/overrides'
import manifest from './content-manifest.json' with { type: 'json' }
import contactsHero from './src/content/contacts-hero.json' with { type: 'json' }
import pageFields from './src/content/page-fields.json' with { type: 'json' }
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { optimizeImagesPlugin } from './scripts/vite/optimize-images-plugin.mjs'
import { optimizeModelsPlugin } from './scripts/vite/optimize-models-plugin.mjs'

export default defineConfig(() => {
  return {
    base: process.env.SITE_BASE || '/freelancet-medved/',
    define: {
      'import.meta.env.VITE_ADMIN_CONTENT': JSON.stringify(
        resolveContent([...Object.values(contactsHero.fields), ...pageFields], manifest),
      ),
    },
    plugins: [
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
