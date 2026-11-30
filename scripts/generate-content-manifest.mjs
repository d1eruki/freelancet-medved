import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { generateContentManifest, scanSources } from '@ya-admin-you-know/content-manifest'
import contactsHero from '../src/content/contacts-hero.json' with { type: 'json' }
import pageFields from '../src/content/page-fields.json' with { type: 'json' }

const root = fileURLToPath(new URL('../', import.meta.url))
const output = new URL('../content-manifest.json', import.meta.url)
const args = process.argv.slice(2)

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
  generateContentManifest({ root, fields: [...heroFields, ...pageFields] })
} else {
  throw new Error('Usage: node scripts/generate-content-manifest.mjs [--audit]')
}
