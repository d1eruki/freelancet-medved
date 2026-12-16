import { resolveContent } from '@d1eruki/content-manifest/overrides'
import manifest from './content-manifest.json' with { type: 'json' }
import contactsHero from './src/content/contacts-hero.json' with { type: 'json' }
import pageFields from './src/content/page-fields.json' with { type: 'json' }
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { getSiteVariant } from './src/data/site-variants.js'
import { optimizeImagesPlugin } from './scripts/vite/optimize-images-plugin.mjs'
import { optimizeModelsPlugin } from './scripts/vite/optimize-models-plugin.mjs'

export default defineConfig(() => {
  const variant = getSiteVariant(process.env.SITE_VARIANT)
  const client = variant.name === 'client'
  const sourcePath = (relative) => fileURLToPath(new URL(relative, import.meta.url))
  return {
    cacheDir: `node_modules/.vite-${variant.name}`,
    base: process.env.SITE_BASE || '/freelancet-medved/',
    define: {
      'import.meta.env.VITE_ADMIN_CONTENT': JSON.stringify(
        resolveContent([...Object.values(contactsHero.fields), ...pageFields], manifest),
      ),
      'import.meta.env.VITE_SITE_ENV': JSON.stringify(process.env.SITE_ENV || 'production'),
      'import.meta.env.VITE_SITE_VARIANT': JSON.stringify(variant.name),
    },
    resolve: {
      alias: {
        '#product-composition': sourcePath(
          client ? './src/components/product-composition-client.vue' : './src/components/ProductComposition.vue',
        ),
        '#product-slider-renders': sourcePath(
          client ? './src/data/product-slider-renders-client.js' : './src/data/product-slider-renders.js',
        ),
      },
    },
    plugins: [
      {
        name: 'site-variant',
        enforce: 'pre',
        transform(source, id) {
          if (id.split('?')[0] !== sourcePath('./src/styles/main.css')) return null
          return source.replace('--color-brand: var(--site-brand);', `--color-brand: ${variant.brand};`)
        },
        transformIndexHtml(html) {
          return html.replace('<html ', `<html data-site-variant="${variant.name}" `)
        },
      },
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
