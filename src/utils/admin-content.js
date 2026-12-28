import ru from '../locales/ru.json'
import { adminText, imageAlt, i18n } from '../i18n.js'
import { alt } from '../content/media.json'
import images from 'virtual:site-media'

// Словарь загружается вместе с кодом страницы до рендера и гидратации.
i18n.global.setLocaleMessage('ru', ru)

export { adminText }

export function adminLines(key, preserveSpaces = false) {
  const lines = adminText(key).split(/\r?\n/)
  if (!preserveSpaces) return lines
  return lines.map((line, index) => (index < lines.length - 1 ? line + ' ' : line))
}

const altPaths = new Map(Object.entries(alt).map(([path, key]) => [key, path.slice(3)]))

export function adminImage(key) {
  const image = images[key]
  if (!image) throw new Error(`Unknown image slot: ${key}`)
  const source = typeof image === 'string' ? { src: image } : image
  return { ...source, alt: imageAlt(altPaths.get(key)) }
}
