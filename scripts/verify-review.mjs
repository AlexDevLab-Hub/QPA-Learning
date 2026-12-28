import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'

const base = '/Surface-sp-cifique-pour-les-d-butants-/'
const origins = ['http://127.0.0.1:4174', 'http://127.0.0.1:4173']
const routes = ['', 'adsorption/', 'determinations/', 'equipements/']

// The workflow compares fresh builds, not the previously committed dist folder.
for (const dir of ['dist', '.review-reference/dist']) {
  for (const route of routes) {
    const html = await readFile(dir + '/' + route + 'index.html', 'utf8')
    assert.ok(html.includes(base), 'Static entry has the production base path: ' + route)
  }
}
const css = async (dir) => {
  const files = (await readdir(dir + '/assets')).filter(name => name.endsWith('.css')).sort()
  return Promise.all(files.map(name => readFile(dir + '/assets/' + name, 'utf8')))
}
for (const path of ['src/App.css','src/index.css','src/hub/hub.css']) {
  assert.deepEqual(await readFile(path), await readFile('.review-reference/' + path), 'CSS source must stay byte-identical')
}
const compiledMatch = JSON.stringify(await css('dist')) === JSON.stringify(await css('.review-reference/dist'))
console.log('PASS: static route entries and CSS source; compiled CSS identical: ' + compiledMatch)

for (const origin of origins) {
  let ready = false
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      ready = (await fetch(origin + base)).ok
      if (ready) break
    } catch { /* Wait for preview server. */ }
    await new Promise(resolve => setTimeout(resolve, 500))
  }
  assert.ok(ready, 'Preview server unavailable: ' + origin)
  const manifest = await (await fetch(origin + base + 'site.webmanifest')).json()
  assert.equal(manifest.name, 'QPA Learning')
  assert.equal(manifest.start_url, './')
  assert.equal(manifest.scope, './')
  for (const icon of manifest.icons) {
    const response = await fetch(new URL(icon.src, origin + base))
    assert.ok(response.ok)
    assert.ok(response.headers.get('content-type')?.includes('image/png'))
  }
}
console.log('PASS: manifest and icons')

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright')
const browser = await chromium.launch({ headless: true })
async function exercise(origin, viewport, language) {
  const context = await browser.newContext({ viewport, reducedMotion: 'reduce' })
  await context.addInitScript(lang => {
    localStorage.setItem('siteLanguage', lang)
    let seed = 123456
    Math.random = () => {
      seed = (1664525 * seed + 1013904223) >>> 0
      return seed / 4294967296
    }
  }, language)
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const snapshots = []
  const go = async route => {
    const response = await page.goto(origin + base + route)
    assert.equal(response.status(), 200)
    await page.locator('main').waitFor()
    await page.waitForTimeout(250)
  }
  const styles = async (selectors) => page.evaluate(selectors => {
    return selectors.flatMap(selector => Array.from(document.querySelectorAll(selector)).slice(0, 10).map(node => {
      const css = getComputedStyle(node)
      const r = node.getBoundingClientRect()
      return [selector, ...[r.width, r.height].map(Math.round), ...['display', 'gridTemplateColumns', 'color', 'backgroundColor', 'fontSize', 'fontFamily', 'fontWeight', 'padding', 'borderRadius', 'borderWidth', 'position'].map(p => css[p])]
    }))
  }, selectors)
  const snapshot = () => page.locator('main').evaluate(main => {
    const clone = main.cloneNode(true)
    clone.querySelectorAll('[style]').forEach(node => node.removeAttribute('style'))
    // The conclusion circles are deliberately positioned statically in the candidate.
    clone.querySelectorAll('.smoothMolecules').forEach(node => node.replaceChildren())
    return clone.outerHTML
  })
  try {
    await go('')
    assert.equal(await page.locator('.qpa-tile').count(), 10)
    assert.equal(await page.locator('.qpa-tile.qpa-available').count(), 1)
    assert.equal(await page.locator('.qpa-tile.qpa-upcoming').count(), 9)
    snapshots.push(await snapshot())
    const geometry = await page.locator('.qpa-tile').evaluateAll(nodes => nodes.map(node => {
      const r = node.getBoundingClientRect()
      return [r.x, r.y, r.width, r.height, r.bottom].map(Math.round)
    }))
    if (viewport.height === 1920) {
      assert.ok(geometry.every(r => r[4] <= viewport.height), 'All ten tiles fit the portrait viewport')
    }
    snapshots.push(geometry)
    snapshots.push(await styles(['.qpa-hub', '.qpa-hub-header', '.qpa-tile', '.qpa-tile h2', '.qpa-tile-status']))
    const other = language === 'fr' ? 'EN' : 'FR'
    await page.locator('.qpa-hub-language').getByRole('button', { name: other }).click()
    assert.equal(await page.locator('html').getAttribute('lang'), other.toLowerCase())
    assert.equal(await page.evaluate(() => localStorage.getItem('siteLanguage')), other.toLowerCase())
    await page.locator('.qpa-hub-language').getByRole('button', { name: language.toUpperCase() }).click()
    await page.locator('.qpa-tile.qpa-available').click()
    await page.locator('#intro').waitFor()
    assert.ok(page.url().includes('/adsorption'))
    snapshots.push(await snapshot())
    assert.equal(await page.locator('.nav a').count(), 8)
    snapshots.push(await styles(['.adsorptionTopbar', '.nav', '.qpa-back-home', '.languageSwitcher', '#intro h1', '.journeyNav']))
    const sliders = page.locator('input[type="range"]')
    const count = await sliders.count()
    assert.equal(count, 4)
    for (let i = 0; i < count; i++) {
      const slider = sliders.nth(i)
      await slider.scrollIntoViewIfNeeded()
      await page.waitForTimeout(500)
      await slider.press('End')
      assert.equal(await slider.inputValue(), await slider.getAttribute('max'))
      snapshots.push(await slider.locator('..').innerText())
    }
    const conclusion = page.locator('.conclusionPauseButton')
    await conclusion.scrollIntoViewIfNeeded()
    await page.waitForTimeout(500)
    if (origin === origins[1]) {
      const result = await page.locator('.smoothMolecules').evaluate(group => {
        const path = group.ownerSVGElement.querySelector('#smoothSurfacePath')
        const circles = [...group.querySelectorAll('circle')]
        return {
          count: circles.length,
          motions: group.querySelectorAll('animateMotion').length,
          deviation: Math.max(...circles.map((circle, i) => {
            const point = path.getPointAtLength(path.getTotalLength() * (0.06 + 0.08 * i))
            return Math.hypot(circle.cx.baseVal.value - point.x, circle.cy.baseVal.value - (point.y - 10))
          }))
        }
      })
      assert.equal(result.count, 12)
      assert.equal(result.motions, 0)
      assert.ok(result.deviation < 0.5, 'All smooth molecules start in their intended positions')
      // Re-enter the module to trigger its normal replay.
      await page.evaluate(() => window.scrollTo(0, 0))
      await page.waitForTimeout(350)
      await conclusion.scrollIntoViewIfNeeded()
      await page.waitForTimeout(250)
      assert.equal(await page.locator('.smoothMolecules circle[cx][cy]').count(), 12)
    }
    await conclusion.click()
    assert.equal(await conclusion.innerText(), '▶')
    await conclusion.click()
    await page.locator('.journeyLinks a[href$="/determinations"]').click()
    await page.locator('.determinationGrid').waitFor()
    assert.equal(await page.locator('.determinationCard').count(), 4)
    snapshots.push(await snapshot())
    snapshots.push(await styles(['.lessonBackControls .backButton', '.lessonBackControls .qpa-back-home', '.determinationCard', '.animatedGraph']))
    assert.equal(await page.locator('.graphBetZone').getAttribute('d'), 'M62 148.89331 C86.33773 120.15127, 113.0044 112, 142 112')
    const pause = page.locator('.graphPauseButton').first()
    await pause.click()
    assert.equal(await page.locator('.graphPaused').count(), 1)
    await pause.click()
    assert.equal(await page.locator('.graphPaused').count(), 0)
    await page.locator('.equipmentButtonWrapper a').click()
    await page.locator('.equipmentGrid').waitFor()
    assert.equal(await page.locator('.equipmentFlip').count(), 6)
    assert.equal(await page.locator('.deviceFlip').count(), 3)
    snapshots.push(await styles(['.equipmentGrid', '.equipmentFlip', '.deviceFlip']))
    snapshots.push(await snapshot())
    await page.locator('.lessonBackControls .backButton').click()
    await page.locator('.determinationGrid').waitFor()
    await page.locator('.lessonBackControls .qpa-back-home').click()
    await page.locator('.qpa-hub-grid').waitFor()
    for (const route of routes.slice(1)) {
      await go(route)
      snapshots.push(await page.locator('main').getAttribute('class'))
    }
    assert.deepEqual(errors, [], 'No uncaught browser errors')
    return snapshots
  } finally {
    await context.close()
  }
}
try {
  for (const viewport of [{ width: 1920, height: 1080 }, { width: 1080, height: 1920 }, { width: 390, height: 844 }]) {
    for (const language of ['fr', 'en']) {
      const reference = await exercise(origins[0], viewport, language)
      const candidate = await exercise(origins[1], viewport, language)
      assert.deepEqual(candidate, reference, 'Rendered content and hub layout must match')
      console.log('PASS: ' + viewport.width + 'x' + viewport.height + ' ' + language + ' — navigation, sliders, pause, graph, direct routes')
    }
  }
} finally {
  await browser.close()
}
