import { i18n } from '../i18n.js'
import ru from '../locales/ru.json'
import images from 'virtual:site-media'

// Подключаем исходные тексты вместе со страницами, которым они нужны.
i18n.global.setLocaleMessage('ru', ru)

export function adminText(key, fallback = '') {
  const text = i18n.global.tm(key.replace(/^(ru|en)\./, ''))
  return typeof text === 'string' ? text : fallback
}

export function adminLines(key, preserveSpaces = false) {
  const lines = adminText(key).split(/\r?\n/)
  if (!preserveSpaces) return lines
  return lines.map((line, index) => (index < lines.length - 1 ? line + ' ' : line))
}

export function adminImage(key, fallback) {
  const image = images[key]
  if (!image) throw new Error(`Unknown image slot: ${key}`)
  if (typeof fallback === 'string') return typeof image === 'string' ? image : image.src
  return typeof image === 'string' ? { src: image } : image
}
