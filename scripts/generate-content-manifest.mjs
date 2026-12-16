import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { generateContentManifest, scanSources } from '@d1eruki/content-manifest'
import contactsHero from '../src/content/contacts-hero.json' with { type: 'json' }
import pageFields from '../src/content/page-fields.json' with { type: 'json' }

const root = fileURLToPath(new URL('../', import.meta.url))
const output = new URL('../content-manifest.json', import.meta.url)
const args = process.argv.slice(2)

async function loadPagePaths() {
  const server = await createServer({
    root,
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  try {
    const { pageRoutes } = await server.ssrLoadModule('/src/data/page-routes.js')
    const paths = new Map(
      pageRoutes.map((page) => [page.categorySlug ?? page.legalKey ?? page.type, page.path]),
    )
    paths.set('not-found', '/404.html')
    return paths
  } finally {
    await server.close()
  }
}

if (args.length === 1 && args[0] === '--audit') {
  console.log(JSON.stringify(scanSources({ root }), null, 2))
} else if (!args.length) {
  if (existsSync(output)) {
    const previous = JSON.parse(readFileSync(output, 'utf8'))
    for (const field of previous.fields ?? []) {
      if (
        field.type === 'image' &&
        field.value !== field.sourceValue &&
        !/^src\/assets\/admin-content\/[A-Za-z0-9_-]+\.(?:avif|jpe?g|png|webp)$/i.test(field.value)
      ) {
        throw new Error(`Unsupported replacement image for ${field.key}: ${field.value}`)
      }
    }
  }
  const heroFields = Object.values(contactsHero.fields).map((field) => ({
    ...field,
    section: contactsHero.section,
    group: contactsHero.group,
  }))
  const paths = await loadPagePaths()
  const fields = [...heroFields, ...pageFields].map((field) => {
    const [, page] = field.key.split('.')
    if (page === 'shared') return field
    const pagePath = paths.get(page)
    if (!pagePath) throw new Error(`Unknown page for ${field.key}`)
    return { ...field, pagePath }
  })
  generateContentManifest({ root, fields })
} else {
  throw new Error('Usage: node scripts/generate-content-manifest.mjs [--audit]')
}
