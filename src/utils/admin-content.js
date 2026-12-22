const { text, edits } = import.meta.env.VITE_ADMIN_CONTENT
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
  return Object.hasOwn(text, key) ? text[key] : fallback
}

export function adminLines(key, preserveSpaces = false) {
  const lines = adminText(key).split(/\r?\n/)
  if (!preserveSpaces) return lines
  return lines.map((line, index) => (index < lines.length - 1 ? line + ' ' : line))
}

export function adminImage(key, fallback) {
  if (!Object.hasOwn(edits, key)) return fallback
  const replacement = replacements[`/${edits[key]}`]
  if (!replacement) return fallback
  if (typeof fallback === 'string') {
    return typeof replacement === 'string' ? replacement : replacement.src
  }
  return typeof replacement === 'string' ? { src: replacement } : replacement
}

export function adminTextOverride(key) {
  return Object.hasOwn(text, key) && Object.hasOwn(edits, key) ? edits[key] : undefined
}
