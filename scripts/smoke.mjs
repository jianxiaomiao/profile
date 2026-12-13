import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { preview } from 'vite'
import { mkdir } from 'node:fs/promises'

const out = process.argv[2] || 'screenshots'
await mkdir(out, { recursive: true })
const server = process.env.PROFILE_URL ? null : await preview({ preview: { host: '127.0.0.1', port: 4227, strictPort: true } })
let browser
try {
  browser = await chromium.launch()
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    const mobile = width < 700
    const size = width + 'x' + height
    const page = await browser.newPage({
      viewport: { width, height }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile,
      reducedMotion: 'reduce'
    })
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('response', r => { if (r.status() >= 400) errors.push(r.url()) })
    await page.goto(process.env.PROFILE_URL || 'http://127.0.0.1:4227/profile/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    async function checkWidth() {
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, size + ' overflow')
    }
    await checkWidth()
    assert.equal(await page.locator('article').count(), 6)
    assert.equal(await page.locator('a.evidence').count(), 12)
    assert.equal(await page.locator('footer a[target="_blank"]').count(), 3)
    assert.ok(await page.locator('h1').evaluate(el => el.clientHeight < 1.2 * parseFloat(getComputedStyle(el).fontSize)))
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto')
    await page.screenshot({ path: out + '/' + size + '.png' })
    await page.screenshot({ path: out + '/' + size + '-full.png', fullPage: true })
    await page.keyboard.press('Tab')
    assert.ok(await page.locator('.skip').evaluate(el => el.matches(':focus-visible')))
    await page.keyboard.press('Tab')
    const repos = ['Nexus','flowOps','newCrisp','Read','portal','WebTsglxt']
    for (const repo of repos) {
      const link = page.locator('article a[href="https://github.com/jianxiaomiao/' + repo + '"]')
      assert.ok(await link.isVisible())
      assert.equal(await link.getAttribute('target'), '_blank')
    }
    if (mobile) {
      await page.locator('.menu-button').tap()
      await checkWidth()
      await page.keyboard.press('Escape')
      assert.ok(await page.locator('nav').isHidden())
      await page.locator('.menu-button').tap()
    }
    await page.locator('nav a[href="#works"]').click()
    await page.waitForURL('**/#works')
    await page.reload({ waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    assert.ok(Math.abs(await page.locator('#works').evaluate(el => el.getBoundingClientRect().top)) <= 25)
    await page.getByRole('button', { name: '列表视图' }).click()
    assert.equal(await page.locator('.compact').count(), 6)
    await checkWidth()
    await page.getByRole('button', { name: '图文视图' }).click()
    const diagram = page.locator('.diagram')
    await page.locator('.interconnect').screenshot({path: out + '/' + size + '-systems.png'})
    await page.locator('#practice').screenshot({path: out + '/' + size + '-practice.png'})
    for (const [i, repo] of repos.slice(0, 3).entries()) {
      const button = diagram.getByRole('button').nth(i)
      if (mobile) await button.tap()
      else await button.press('Enter')
      assert.equal(await button.getAttribute('aria-pressed'), 'true')
      assert.equal(await diagram.locator('[aria-pressed=true]').count(), 1)
      const target = 'https://github.com/jianxiaomiao/' + repo
      assert.equal(await page.locator('#system-info a').first().getAttribute('href'), target)
      assert.ok((await page.locator('#system-info a').last().getAttribute('href')).startsWith(target + '/blob/'))
      await checkWidth()
    }
    for (const i of [3, 4, 5, 1, 2, 0]) {
      await page.locator('.case button').nth(i).click()
      assert.ok(await page.locator('#solution-' + i).isVisible())
      assert.equal(await page.locator('.solution:visible').count(), 1)
      assert.equal(await page.locator('.solution:visible .evidence').count(), 2)
      await checkWidth()
    }
    await page.locator('.end a').click()
    await page.waitForURL('**/#top')
    assert.deepEqual(errors, [])
    console.log(size, 'PASS')
    await page.close()
  }
} finally {
  await browser?.close()
  server?.httpServer.close()
}
