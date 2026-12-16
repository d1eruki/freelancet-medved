import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
import { execFileSync } from 'node:child_process'
import { appendFileSync } from 'node:fs'
import { isDeepStrictEqual } from 'node:util'

// Compare only inputs consumed by the site. A failed comparison requires full coverage.
function comparable(path, json) {
  const value = JSON.parse(json)
  if (path === 'content-manifest.json') return require('@d1eruki/content-manifest/overrides').contentOverrides(value)
  delete value.version
  if (path === 'package-lock.json') delete value.packages[''].version
  return value
}

function classify(path, readPair) {
  if (path === 'README.md' || path.startsWith('docs/') || path === 'scripts/select-checks.test.mjs') return ['metadata']
  if (['package.json', 'package-lock.json', 'content-manifest.json'].includes(path)) {
    const [before, after] = readPair(path).map((data) => comparable(path, data))
    if (!isDeepStrictEqual(before, after)) return ['full']
    return [path === 'content-manifest.json' ? 'manifest' : 'metadata']
  }
  if (path === 'scripts/generate-content-manifest.mjs') return ['manifest']
  if (path === 'public/api/contact.php') return ['api']
  if (path === 'scripts/check-contact-api.mjs') return ['api-tests']
  if (path === 'scripts/deploy-timeweb.test.mjs') return ['deployment-tests']
  if (path === 'scripts/check-build.test.mjs' || path.startsWith('tests/browser/')) return ['browser']
  if (['src/data/product-slider-renders.js', 'src/components/ProductComposition.vue'].includes(path))
    return ['original']
  if (['src/data/product-slider-renders-client.js', 'src/components/product-composition-client.vue'].includes(path))
    return ['client']
  if (['src/utils/metrika.js', 'src/components/metrika-notice.vue'].includes(path)) return ['analytics']
  if (
    [
      'src/components/ContactForm.vue',
      'src/components/contact-action-section.vue',
      'src/components/contact-form-dialog.vue',
    ].includes(path)
  )
    return ['form']
  if (path.startsWith('src/content/')) return ['shared', 'manifest']
  if (path.startsWith('src/pages/') || path.startsWith('src/assets/')) return ['shared']
  return ['full']
}

export function selectChecks(paths, readPair) {
  const changes = new Set()
  try {
    for (const path of paths) for (const key of classify(path, readPair)) changes.add(key)
  } catch {
    return complete('Metadata unavailable')
  }
  if (changes.has('full')) return complete('Shared or unknown changes')
  return plan(changes, [...changes].join(', ') || 'No changes')
}

function complete(reason) {
  return plan(new Set(['full']), reason)
}

function plan(changes, reason) {
  const full = changes.has('full')
  const shared =
    full || changes.has('shared') || changes.has('browser') || changes.has('form') || changes.has('analytics')
  const variants = ['original', 'client'].filter((name) => shared || changes.has(name))
  const filters = new Set(['site'])
  if (changes.has('form') || changes.has('analytics')) {
    filters.add('contact-form')
    filters.add('metrika')
  }
  if (changes.has('client') || changes.has('original')) {
    filters.add('motion-and-webgl')
    filters.add('image-loading')
    filters.add('runtime-optimization')
  }
  const all = full || changes.has('shared') || changes.has('browser')
  const api = full || changes.has('api') || changes.has('api-tests') || changes.has('form')
  return {
    reason,
    quality: full || [...changes].some((key) => key !== 'metadata'),
    manifest: full || changes.has('manifest'),
    api,
    pages: variants.length > 0,
    variants: JSON.stringify(variants),
    filter: all ? '.*' : '(' + [...filters].join('|') + ')\\.spec\\.mjs$',
    deploy: full || ['client', 'shared', 'api', 'form', 'analytics'].some((key) => changes.has(key)),
  }
}

export function compareRevisions(base, head = 'HEAD') {
  if (!base) return complete('No verified deployment or PR base')
  const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 8_000_000 })
  try {
    const paths = git('diff', '--name-only', '--no-renames', '-z', base, head, '--').split('\0').filter(Boolean)
    return selectChecks(paths, (path) => [base, head].map((ref) => git('show', ref + ':' + path)))
  } catch {
    return complete('Revision comparison failed')
  }
}

if (import.meta.main) {
  const { GITHUB_EVENT_NAME, BASE_SHA, GITHUB_OUTPUT, GITHUB_STEP_SUMMARY, ALLOW_DEPLOY } = process.env
  const result = GITHUB_EVENT_NAME === 'workflow_dispatch' ? complete('Manual full check') : compareRevisions(BASE_SHA)
  result.deploy &&=
    GITHUB_EVENT_NAME === 'push' || (GITHUB_EVENT_NAME === 'workflow_dispatch' && ALLOW_DEPLOY === 'true')
  const { reason, ...steps } = result
  const summary =
    [
      '### Checks — ' + reason,
      '',
      ...Object.entries(steps).map(
        ([key, value]) => '- ' + key + ' — ' + (value === true ? 'run' : value === false ? 'skip' : value),
      ),
    ].join('\n') + '\n'
  console.log(summary)
  if (GITHUB_STEP_SUMMARY) appendFileSync(GITHUB_STEP_SUMMARY, summary)
  if (GITHUB_OUTPUT)
    for (const [key, value] of Object.entries(steps)) appendFileSync(GITHUB_OUTPUT, key + '=' + value + '\n')
}
