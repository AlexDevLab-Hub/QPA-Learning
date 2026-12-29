import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const [port, base] = process.argv.slice(2)
const origin = 'http://127.0.0.1:' + port
const root = origin + base
let ready = false
for (let attempt = 0; attempt < 60; attempt++) {
  try {
    ready = (await fetch(root)).ok
    if (ready) break
  } catch { /* Wait for preview. */ }
  await new Promise(resolve => setTimeout(resolve, 500))
}
assert.ok(ready, 'Preview unavailable: ' + root)

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright')
const browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) })
try {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  for (const [route, selector] of [
    ['', '.qpa-hub-grid'],
    ['adsorption/', '#intro'],
    ['determinations/', '.determinationGrid'],
    ['equipements/', '.equipmentGrid'],
  ]) {
    const html = await readFile('dist/' + route + 'index.html', 'utf8')
    assert.ok(html.includes(base + 'assets/'))
    const response = await page.goto(root + route)
    assert.equal(response.status(), 200)
    await page.locator(selector).waitFor()
    if (route) {
      await page.locator('.qpa-back-home').click()
      await page.locator('.qpa-hub-grid').waitFor()
      assert.equal(new URL(page.url()).pathname.replace(/\/$/, ''), base.replace(/\/$/, ''))
    }
  }
  await page.locator('.qpa-tile.qpa-available').click()
  await page.locator('#intro').waitFor()
  assert.equal(new URL(page.url()).pathname, base + 'adsorption')
  const manifest = await (await fetch(root + 'site.webmanifest')).json()
  assert.equal(manifest.start_url, './')
  assert.equal(manifest.scope, './')
  for (const icon of manifest.icons) {
    const response = await fetch(new URL(icon.src, root))
    assert.ok(response.ok)
    assert.ok(response.headers.get('content-type')?.includes('image/png'))
  }
  assert.deepEqual(errors, [])
  console.log('PASS: all routes, navigation, manifest and icons at ' + base)
} finally {
  await browser.close()
}
