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
      pair((v) => ({ packages: { '': {}, 'node_modules/vue': { version: v } } })),
    ).deploy,
  )
  assert.ok(selectChecks(['package.json'], () => ['{}', 'broken']).deploy)
})
test('editor labels are separate from published replacements', () => {
  const item = (value, group) =>
    JSON.stringify({ schemaVersion: 1, fields: [{ key: 'title', type: 'text', sourceValue: 'old', value, group }] })
  const plan = selectChecks(['content-manifest.json'], () => [item('a', 'one'), item('a', 'two')])
  assert.ok(plan.manifest && !plan.deploy)
  for (const [a, b] of [
    ['old', 'new'],
    ['new', 'old'],
    ['a', 'b'],
  ]) {
    assert.ok(selectChecks(['content-manifest.json'], () => [item(a), item(b)]).deploy)
  }
})
test('original text comes from source fields, not unedited manifest values', () => {
  const plan = selectChecks(['content-manifest.json'], () =>
    ['a', 'b'].map((value) =>
      JSON.stringify({ schemaVersion: 1, fields: [{ type: 'text', key: 'name', value, sourceValue: value }] }),
    ),
  )
  assert.ok(plan.manifest && !plan.deploy)
  assert.ok(selectChecks(['src/content/page-fields.json']).deploy)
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
test('variant aliases select only their consumers', () => {
  const original = 'src/components/ProductComposition.vue'
  const client = 'src/components/product-composition-client.vue'
  assert.deepEqual(JSON.parse(selectChecks([original]).variants), ['original'])
  assert.ok(!selectChecks([original]).deploy)
  assert.deepEqual(JSON.parse(selectChecks([client]).variants), ['client'])
  assert.ok(selectChecks([client]).deploy)
  assert.deepEqual(JSON.parse(selectChecks([original, client]).variants), ['original', 'client'])
  assert.equal(selectChecks(['tests/browser/site.spec.mjs']).deploy, false)
})
