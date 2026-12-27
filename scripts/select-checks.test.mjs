import test from 'node:test'
import assert from 'node:assert/strict'
import { selectChecks, compareRevisions } from './select-checks.mjs'

test('documentation and selector tests do not publish', () => {
  const plan = selectChecks(['README.md', 'scripts/select-checks.test.mjs'])
  assert.equal(plan.deploy, false)
  assert.equal(plan.pages, false)
})

test('unknown paths and unavailable revisions require full coverage', () => {
  for (const plan of [selectChecks(['README.md', 'unknown']), compareRevisions('')]) {
    assert.ok(plan.deploy && plan.pages)
  }
})
test('version-only changes skip deployment but dependencies do not', () => {
  const pair = (pkg) => ['1', '2'].map((version) => JSON.stringify(pkg(version)))
  const version = (path) =>
    pair((version) => (path === 'package.json' ? { version } : { version, packages: { '': { version } } }))
  assert.equal(selectChecks(['package-lock.json', 'package.json'], version).deploy, false)
  assert.ok(selectChecks(['package.json'], () => pair((v) => ({ dependencies: { vue: v } }))).deploy)
  assert.ok(
    selectChecks(['package-lock.json'], () =>
      pair((v) => ({
        packages: { '': {}, 'node_modules/vue': { version: v } },
      })),
    ).deploy,
  )
  assert.ok(selectChecks(['package.json'], () => ['{}', 'broken']).deploy)
})
test('media groups are metadata while paths and image sizes affect the site', () => {
  const media = (asset, group, responsive = []) =>
    JSON.stringify({ assets: { cover: asset }, groups: [group], responsive })
  const plan = (a, b) => selectChecks(['src/content/media.json'], () => [a, b])
  const initial = media('cover.png', 'hero')
  const regrouped = plan(initial, media('cover.png', 'intro'))
  assert.ok(regrouped.manifest && !regrouped.deploy)
  assert.ok(plan(initial, media('other.png', 'hero')).deploy)
  assert.ok(plan(initial, media('cover.png', 'hero', ['cover'])).deploy)
  assert.ok(plan(initial, 'broken').deploy)
})
test('dictionary changes validate sources and run page checks', () => {
  for (const locale of ['ru', 'en']) {
    const plan = selectChecks([`src/locales/${locale}.json`])
    assert.ok(plan.manifest && plan.pages && plan.deploy)
  }
})
test('PHP checks, form checks and analytics combine without hiding changes', () => {
  const api = selectChecks(['public/api/contact.php'])
  assert.ok(api.api && !api.pages && api.deploy)
  const analytics = selectChecks(['src/utils/metrika.js'])
  assert.ok(!analytics.api && analytics.pages && analytics.deploy)
  const form = selectChecks(['src/components/ContactForm.vue', 'src/utils/metrika.js'])
  assert.ok(form.api && form.pages && form.deploy)
  for (const file of ['site', 'metrika', 'contact-form']) assert.match(file + '.spec.mjs', new RegExp(form.filter))
  assert.doesNotMatch('image-loading.spec.mjs', new RegExp(form.filter))
  assert.ok(!selectChecks(['scripts/check-contact-api.mjs']).deploy)
})
test('slider changes select the relevant browser checks once', () => {
  for (const file of ['src/components/ProductComposition.vue', 'src/data/product-slider-renders.js']) {
    const plan = selectChecks([file])
    assert.ok(plan.pages && plan.deploy && !plan.api)
    for (const name of ['site', 'motion-and-webgl', 'image-loading', 'runtime-optimization'])
      assert.match(name + '.spec.mjs', new RegExp(plan.filter))
    assert.doesNotMatch('contact-form.spec.mjs', new RegExp(plan.filter))
  }
  assert.equal(selectChecks(['tests/browser/site.spec.mjs']).deploy, false)
})

test('only plain dictionary edits skip Lighthouse without changing deployment', () => {
  const ru = 'src/locales/ru.json',
    en = 'src/locales/en.json'
  const original = { home: { title: 'Текст' } },
    updated = { home: { title: 'Правка' } }
  const edit = (before, after, paths = [ru]) =>
    selectChecks(paths, (path) =>
      (path === ru && !paths.includes(ru) ? [original, original] : [before, after]).map((value) =>
        JSON.stringify(value),
      ),
    )
  const result = edit(original, updated)
  assert.equal(result.lighthouse, false)
  assert.equal(result.deploy, true)
  assert.equal(edit({}, { home: { title: 'Text' } }, [en]).lighthouse, false)
  assert.equal(edit(original, updated, [ru, en]).lighthouse, false)
  for (const file of ['src/content/media.json', 'src/assets/new.webp', 'src/main.js', 'index.html']) {
    assert.equal(edit(original, updated, [ru, file]).lighthouse, true, file)
  }
  for (const key of ['seo', 'meta', 'href', 'imageAlt', 'url', 'link']) {
    assert.equal(edit({ [key]: original }, { [key]: updated }).lighthouse, true, key)
  }
  for (const value of ['', 'https://example.org', '<a>Link</a>', 42, null]) {
    assert.equal(edit(original, { home: { title: value } }).lighthouse, true)
  }
  assert.equal(edit(original, {}).lighthouse, true)
  assert.equal(edit({}, updated).lighthouse, true)
  assert.equal(edit({}, { unknown: 'New' }, [en]).lighthouse, true)
  assert.equal(selectChecks([ru], () => ['{}', 'bad']).lighthouse, true)
  assert.equal(compareRevisions('').lighthouse, true)
})
