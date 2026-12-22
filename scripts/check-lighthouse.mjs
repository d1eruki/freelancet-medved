import { appendFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const siteUrl = 'https://medved.beer/'
const pagePath = process.env.LIGHTHOUSE_PAGE_PATH || '/'
const pageId = pageIdForPath(pagePath)
const url = new URL(pagePath, siteUrl).href
const devices = {
  mobile: [390, 844, 3, 4, 150, 1638],
  tablet: [820, 1180, 2, 2, 100, 4096],
  desktop: [1440, 900, 1, 1, 40, 10240],
}

function profileConfig(profile, desktop, mobileUserAgent) {
  if (!Object.hasOwn(devices, profile)) throw new Error('Unknown profile: ' + profile)
  const [width, height, deviceScaleFactor, cpuSlowdownMultiplier, rttMs, throughputKbps] = devices[profile]
  const mobile = profile !== 'desktop'
  const base = mobile ? { extends: 'lighthouse:default' } : desktop
  return {
    ...base,
    settings: {
      ...base.settings,
      formFactor: mobile ? 'mobile' : 'desktop',
      screenEmulation: { mobile, width, height, deviceScaleFactor, disabled: false },
      emulatedUserAgent:
        profile === 'tablet'
          ? mobileUserAgent.replace(' Mobile ', ' ')
          : mobile
            ? mobileUserAgent
            : desktop.settings.emulatedUserAgent,
      throttlingMethod: 'simulate',
      throttling: { cpuSlowdownMultiplier, rttMs, throughputKbps },
    },
  }
}

function checkProfile(actual, expected) {
  for (const key of ['screenEmulation', 'throttling']) {
    for (const [field, value] of Object.entries(expected[key])) {
      if (actual[key][field] !== value) throw new Error('Profile mismatch: ' + key + '.' + field)
    }
  }
  for (const key of ['formFactor', 'emulatedUserAgent', 'throttlingMethod']) {
    if (actual[key] !== expected[key]) throw new Error('Profile mismatch: ' + key)
  }
}

const profiles = Object.keys(devices)
const runs = 3
const categories = ['performance', 'accessibility', 'best-practices', 'seo']
const directory = resolve(process.env.LIGHTHOUSE_REPORTS || `/tmp/medved-lighthouse-production-reports/${pageId}`)

function pageIdForPath(path) {
  if (!/^\/(?:[a-z0-9-]+\/)*$/.test(path)) throw new Error('Invalid LIGHTHOUSE_PAGE_PATH')
  return path === '/' ? 'home' : path.slice(1, -1).replaceAll('/', '-')
}

async function listPages() {
  const { createServer } = await import('vite')
  const server = await createServer({
    logLevel: 'silent',
    server: { middlewareMode: true, hmr: false, watch: null },
  })
  try {
    const { pageRoutes } = await server.ssrLoadModule('/src/data/page-routes.js')
    const pages = pageRoutes.map(page => ({
      path: page.path,
      id: pageIdForPath(page.path),
    }))
    if (!pages.length || new Set(pages.map(page => page.id)).size !== pages.length) {
      throw new Error('Audit page identifiers must be nonempty and unique')
    }
    const matrix = JSON.stringify({ include: pages })
    if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `matrix=${matrix}\n`)
    console.info(matrix)
  } finally {
    await server.close()
  }
}

function median(values) {
  const sorted = values.filter(Number.isFinite).sort((a, b) => a - b)
  if (!sorted.length) return null
  const middle = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2
}
function number(value, digits = 0) {
  return Number.isFinite(value) ? value.toFixed(digits) : '—'
}

async function summarize() {
  const columns = ['Профиль', 'Успешные замеры', 'Скорость: медиана (диапазон)', 'Доступность', 'Практики', 'SEO', 'LCP, с', 'TBT, мс', 'CLS']
  const lines = [
    `# Lighthouse: production — ${pagePath}`, '', url, '',
    `Возраст подтверждён заранее; холодный кеш. Метрика включена. Каждый профиль измеряется трижды, последовательно.`, '',
    `| ${columns.join(' | ')} |`,
    `| ${columns.map(() => '---').join(' | ')} |`,
  ]
  let failed = false
  const failures = []
  const metadata = []
  for (const profile of profiles) {
    const reports = []
    for (let run = 1; run <= runs; run++) {
      const name = `${profile}-${run}`
      try {
        const report = JSON.parse(await readFile(resolve(directory, `${name}.json`), 'utf8'))
        if (report.runtimeError) throw new Error(report.runtimeError.message)
        if (report.requestedUrl !== url || (report.finalDisplayedUrl || report.finalUrl) !== url) {
          throw new Error('Отчёт относится к другому адресу или страница перенаправила запрос')
        }
        if (categories.some(category => !Number.isFinite(report.categories?.[category]?.score))) {
          throw new Error('В отчёте отсутствуют баллы обязательных категорий')
        }
        reports.push(report)
      } catch (error) {
        failed = true
        failures.push(`${name}: ${error.message}`)
      }
    }
    const scores = category => reports.map(report => report.categories[category].score * 100)
    const metric = audit => median(reports.map(report => report.audits[audit]?.numericValue))
    const speed = scores('performance')
    const lcp = metric('largest-contentful-paint')
    const range = speed.length ? `${number(Math.min(...speed))}–${number(Math.max(...speed))}` : '—'
    const values = [
      profile, `${reports.length}/${runs}`, `${number(median(speed))} (${range})`,
      number(median(scores('accessibility'))), number(median(scores('best-practices'))),
      number(median(scores('seo'))),
      number(lcp === null ? null : lcp / 1000, 2), number(metric('total-blocking-time')),
      number(metric('cumulative-layout-shift'), 3),
    ]
    lines.push(`| ${values.join(' | ')} |`)
    if (reports.length) {
      const report = reports[0]
      metadata.push(`Профиль ${profile}: Lighthouse ${report.lighthouseVersion}; браузер ${report.environment?.hostUserAgent || report.userAgent}; начало ${report.fetchTime}.`)
      for (const warning of new Set(reports.flatMap(report => report.runWarnings || []))) {
        metadata.push(`Предупреждение ${profile}: ${warning}`)
      }
    }
  }
  lines.push('', ...metadata, '', 'Медиана каждой метрики рассчитана отдельно. Баллы не блокируют публикацию; ошибка или неполный набор замеров отмечаются как сбой аудита.')
  if (failures.length) lines.push('', '## Неудачные замеры', '', ...failures.map(failure => `- ${failure}`))
  const summary = lines.join('\n') + '\n'
  await writeFile(resolve(directory, 'summary.md'), summary)
  if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, summary)
  console.info(summary)
  if (failed) process.exitCode = 1
}

async function collect() {
  if (!process.env.LIGHTHOUSE_MODULES) throw new Error('Укажите LIGHTHOUSE_MODULES с временными зависимостями аудита')
  const require = createRequire(resolve(process.env.LIGHTHOUSE_MODULES, 'audit.cjs'))
  const load = name => import(pathToFileURL(require.resolve(name)).href)
  const [{ default: lighthouse }, chromeLauncher, { default: puppeteer }, { default: desktop }, { userAgents }] = await Promise.all([
    load('lighthouse'), load('chrome-launcher'), load('puppeteer-core'), load('lighthouse/core/config/lr-desktop-config.js'), load('lighthouse/core/config/constants.js'),
  ])
  for (const profile of profiles) {
    for (let run = 1; run <= runs; run++) {
      const name = `${profile}-${run}`
      let chrome, browser
      try {
        console.info(`Lighthouse ${name}: ${url}`)
        chrome = await chromeLauncher.launch({
          chromePath: process.env.CHROME_PATH,
          chromeFlags: ['--headless', '--no-sandbox', '--disable-extensions'],
        })
        browser = await puppeteer.connect({ browserURL: `http://127.0.0.1:${chrome.port}` })
        const [page] = await browser.pages()
        // Подготовка хранилища без выполнения кода сайта, прогрева 3D или Метрики.
        await page.setJavaScriptEnabled(false)
        const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 })
        if (!response?.ok() || page.url() !== url) {
          throw new Error('Проверяемая страница недоступна или перенаправила на другой адрес')
        }
        await page.evaluate(() => localStorage.setItem('medved-age-confirmed', 'true'))
        await page.goto('about:blank')
        await page.setJavaScriptEnabled(true)
        const session = await page.createCDPSession()
        await session.send('Network.clearBrowserCache')
        await session.detach()
        browser.disconnect()
        browser = null
        const config = profileConfig(profile, desktop, userAgents.mobile)
        const result = await lighthouse(url, {
          port: chrome.port, output: ['html', 'json'], logLevel: 'error',
          onlyCategories: categories,
          // Сохраняем только подтверждение возраста; кеш Lighthouse очищает штатно.
          clearStorageTypes: ['file_systems', 'indexeddb', 'websql', 'shader_cache', 'service_workers', 'cache_storage'],
        }, config)
        if (!result) throw new Error('Lighthouse не вернул результат')
        checkProfile(result.lhr.configSettings, config.settings)
        await writeFile(resolve(directory, `${name}.html`), result.report[0])
        await writeFile(resolve(directory, `${name}.json`), result.report[1])
      } catch (error) {
        console.error(`${name}: ${error.message}`)
        await writeFile(resolve(directory, `${name}.error.txt`), error.stack || error.message)
      } finally {
        browser?.disconnect()
        await chrome?.kill()
      }
    }
  }
}

if (process.argv.includes('--list-pages')) {
  await listPages()
} else {
  await mkdir(directory, { recursive: true })
  if (!process.argv.includes('--summarize')) await collect()
  await summarize()
}
