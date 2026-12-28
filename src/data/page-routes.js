import { adminText } from '../i18n.js'
import { catalogCategoryDefinitions } from './catalog-categories.js'

const origin = 'https://medved.beer'

// При выборе маршрута код страницы и её словарь ещё не загружены.
function pageMetadata({ category, ...page }) {
  const id = page.categorySlug ?? page.legalKey ?? page.type
  function format(template) {
    if (!category) return template
    return template.replace(/\{(name|description|count)\}/g, (_, key) =>
      key === 'count' ? category.products.filter((product) => product.enabled !== false).length : category[key],
    )
  }
  return {
    ...page,
    get title() {
      return format(adminText(`ru.${id}.seo.title`))
    },
    get description() {
      return format(adminText(`ru.${id}.seo.description`))
    },
    get siteName() {
      return adminText('ru.shared.seo.siteName')
    },
  }
}

const pages = [
  { path: '/', type: 'home' },
  { path: '/katalog/', type: 'catalog' },
  ...catalogCategoryDefinitions.map((category) => ({
    path: `/katalog/${category.slug}/`,
    type: 'category',
    categorySlug: category.slug,
    category,
  })),
  { path: '/proizvodstvo/', type: 'production' },
  { path: '/o-kompanii/', type: 'about' },
  { path: '/horeca/', type: 'horeca' },
  { path: '/kontakty/', type: 'contacts' },
  { path: '/politika-konfidencialnosti/', type: 'legal', legalKey: 'privacy' },
  { path: '/disclaimer/', type: 'legal', legalKey: 'disclaimer' },
]

export const pageRoutes = pages.map((page) => pageMetadata({ ...page, canonicalUrl: new URL(page.path, origin).href }))
export const notFoundPage = pageMetadata({ type: 'not-found', robots: 'noindex, follow' })

export function findPage(path) {
  const normalized = path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`
  return pageRoutes.find((page) => page.path === normalized) ?? null
}

export function getPageRobots(page) {
  return page.robots || 'index, follow'
}
