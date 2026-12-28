import { createI18n } from 'vue-i18n'
import en from './locales/en.json' with { type: 'json' }

function hasTranslation(value) {
  if (typeof value === 'string') return value.trim().length > 0
  return value !== null && typeof value === 'object' && Object.values(value).some(hasTranslation)
}

export const englishAvailable = hasTranslation(en)

export function resolveLocale(saved, languages, hasEnglish = englishAvailable) {
  const supported = (locale) => locale === 'ru' || (hasEnglish && locale === 'en')
  if (supported(saved)) return saved
  return languages.map((language) => language.toLowerCase().split('-')[0]).find(supported) ?? 'ru'
}

function initialLocale() {
  if (typeof window === 'undefined') return 'ru'
  let saved = new URL(window.location.href).searchParams.get('lang')
  try {
    saved ??= window.localStorage.getItem('locale')
  } catch {
    // Если браузер запрещает хранение, используем язык страницы или браузера.
  }
  return resolveLocale(saved, navigator.languages?.length ? navigator.languages : [navigator.language])
}

export const i18n = createI18n({
  legacy: false,
  locale: initialLocale(),
  fallbackLocale: 'ru',
  missingWarn: false,
  fallbackWarn: false,
  messages: { en },
})

export function adminText(key, fallback = '') {
  const text = i18n.global.tm(key.replace(/^(ru|en)\./, ''))
  return typeof text === 'string' ? text : fallback
}

// Описания изображений доступны только на языке посетителя.
export function imageAlt(path) {
  const { global } = i18n
  return global.te(path, global.locale.value) ? global.tm(path) : ''
}

export function switchLocale() {
  if (!englishAvailable) return
  const locale = i18n.global.locale.value === 'ru' ? 'en' : 'ru'
  const url = new URL(window.location.href)
  try {
    window.localStorage.setItem('locale', locale)
    url.searchParams.delete('lang')
  } catch {
    url.searchParams.set('lang', locale)
  }
  // Юридические страницы собирают строки при загрузке модуля.
  if (url.href === window.location.href) window.location.reload()
  else window.location.assign(url)
}
