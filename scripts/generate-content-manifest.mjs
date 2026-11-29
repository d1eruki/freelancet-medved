import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import {
  generateContentManifest,
  scanSources,
} from '@ya-admin-you-know/content-manifest'
import contactsHero from '../src/content/contacts-hero.json' with { type: 'json' }

const root = fileURLToPath(new URL('../', import.meta.url))
const output = new URL('../content-manifest.json', import.meta.url)
const args = process.argv.slice(2)

if (args.length === 1 && args[0] === '--audit') {
  console.log(JSON.stringify(scanSources({ root }), null, 2))
} else if (!args.length) {
  if (existsSync(output)) {
    const previous = JSON.parse(readFileSync(output, 'utf8'))
    const cover = Array.isArray(previous?.fields)
      ? previous.fields.find(
          (field) =>
            field?.key === contactsHero.fields.cover.key &&
            field.type === 'image',
        )
      : undefined
    if (
      typeof cover?.value === 'string' &&
      cover.value !== cover.sourceValue &&
      !/^src\/assets\/admin-content\/[A-Za-z0-9_-]+\.(?:avif|jpe?g|png|webp)$/i.test(
        cover.value,
      )
    ) {
      throw new Error(
        `Unsupported replacement image for ${cover.key}: ${cover.value}`,
      )
    }
  }
  generateContentManifest({
    root,
    fields: Object.values(contactsHero.fields).map((field) => ({
      ...field,
      section: contactsHero.section,
      group: contactsHero.group,
    })),
  })
} else {
  throw new Error('Usage: node scripts/generate-content-manifest.mjs [--audit]')
}
