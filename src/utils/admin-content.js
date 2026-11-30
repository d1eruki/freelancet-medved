import manifest from '../../content-manifest.json' with { type: 'json' }

const fields = new Map(manifest.fields.map((field) => [field.key, field]))
const replacements = import.meta.env
  ? {
      ...import.meta.glob('/src/assets/admin-content/*.{jpg,jpeg,png,webp}', {
        eager: true,
        import: 'default',
        query: '?responsive',
      }),
      ...import.meta.glob('/src/assets/admin-content/*.avif', {
        eager: true,
        import: 'default',
        query: '?url',
      }),
    }
  : {}

export function adminText(key, fallback = '') {
  const field = fields.get(key)
  return field?.type === 'text' ? field.value : fallback
}

export function adminLines(key, preserveSpaces = false) {
  const lines = adminText(key).split(/\r?\n/)
  if (!preserveSpaces) return lines
  return lines.map((line, index) => (index < lines.length - 1 ? line + ' ' : line))
}

export function adminImage(key, fallback) {
  const field = fields.get(key)
  if (field?.type !== 'image' || field.value === field.sourceValue) return fallback
  const replacement = replacements[`/${field.value}`]
  if (!replacement) return fallback
  if (typeof fallback === 'string') {
    return typeof replacement === 'string' ? replacement : replacement.src
  }
  return typeof replacement === 'string' ? { src: replacement } : replacement
}

export function adminTextOverride(key) {
  const field = fields.get(key)
  return field?.type === 'text' && field.value !== field.sourceValue ? field.value : undefined
}
