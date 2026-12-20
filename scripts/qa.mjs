// QA against the built site served by `npm run preview`.
// Usage: npm run build && npm run qa   (preview is started automatically on port 4173)
import { chromium } from 'playwright'
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'

const PORT = 4173
const BASE_PATH = process.env.BASE_PATH ?? `/${process.env.REPO_NAME ?? 'opal'}/`
const ORIGIN = `http://localhost:${PORT}`
const BASE = `${ORIGIN}${BASE_PATH}`
const SHOTS = 'screenshots'
mkdirSync(SHOTS, { recursive: true })

const routes = [
  ['home', ''],
  ['products', 'products'],
  ['product-detail', 'products/jewellery-scales'],
  ['industries', 'industries'],
  ['service', 'service'],
  ['about', 'about'],
  ['contact', 'contact'],
  ['not-found', 'this-does-not-exist'],
]

const failures = []
const check = (cond, msg) => {
  if (!cond) failures.push(msg)
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`)
}

const preview = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], {
  stdio: ['ignore', 'pipe', 'pipe'],
})
await sleep(3500)

const browser = await chromium.launch({ channel: process.env.QA_CHANNEL ?? 'chrome', args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] })

try {
  // 1. Every route at mobile and desktop widths: console errors, screenshots, overflow.
  for (const [name, path] of routes) {
    for (const width of [390, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } })
      const errors = []
      page.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text())
      })
      page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))

      await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle' })
      // Scroll through the page so scroll-triggered reveals run before the full-page capture.
      await page.evaluate(async () => {
        for (let y = 0; y <= document.documentElement.scrollHeight; y += 400) {
          window.scrollTo(0, y)
          await new Promise((r) => setTimeout(r, 60))
        }
        window.scrollTo(0, document.documentElement.scrollHeight)
        await new Promise((r) => setTimeout(r, 300))
        window.scrollTo(0, 0)
      })
      await page.waitForTimeout(700)
      await page.screenshot({ path: `${SHOTS}/${name}-${width}.png`, fullPage: true })

      // Ignore font CDN noise when offline; everything else is a real error.
      const real = errors.filter((e) => !/fonts\.(googleapis|gstatic)/.test(e) && !/Failed to load resource/.test(e))
      check(real.length === 0, `${name} @${width}px has no console errors${real.length ? ': ' + real.join(' | ') : ''}`)
      await page.close()
    }
  }

  // 2. No horizontal scroll at 360px on every route.
  for (const [name, path] of routes) {
    const page = await browser.newPage({ viewport: { width: 360, height: 800 } })
    await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle' })
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    check(overflow <= 0, `${name} has no horizontal overflow at 360px (overflow ${overflow}px)`)
    await page.close()
  }

  // 3. Deep link: open a product URL directly, reload, confirm it renders.
  const deep = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await deep.goto(`${BASE}products/jewellery-scales`, { waitUntil: 'networkidle' })
  await deep.reload({ waitUntil: 'networkidle' })
  check((await deep.locator('h1').first().textContent())?.trim() === 'Jewellery Scales', 'deep link /products/jewellery-scales renders after hard reload')
  await deep.close()

  // 4. Navigation: click through desktop nav.
  const nav = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await nav.goto(BASE, { waitUntil: 'networkidle' })
  await nav.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Products' }).click()
  await nav.waitForURL(/\/products$/)
  check(nav.url().endsWith(`${BASE_PATH}products`), 'nav click reaches /products')
  const activeNav = await nav.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Products' }).getAttribute('class')
  check((activeNav ?? '').includes('after:scale-x-100'), 'active nav link is styled as active on /products')

  // 5. Product filter.
  await nav.getByRole('button', { name: /^Industrial/ }).click()
  await nav.waitForTimeout(150)
  const count = await nav.locator('[aria-live="polite"]').first().textContent()
  check(/Showing 4 products/.test(count ?? ''), `Industrial filter shows 4 products (got "${count?.trim()}")`)
  check(nav.url().includes('filter=Industrial'), 'filter is reflected in the URL')

  // 6. Product detail + WhatsApp CTA href.
  await nav.goto(`${BASE}products/bench-scales`, { waitUntil: 'networkidle' })
  const wa = nav.getByRole('link', { name: 'Get a Quote on WhatsApp' }).first()
  const href = await wa.getAttribute('href')
  check(href?.startsWith('https://wa.me/919360733579?text='), 'WhatsApp quote CTA uses the client number')
  check(decodeURIComponent(href ?? '').includes('Bench Scales'), 'WhatsApp quote message names the product')

  // 7. Click-to-call links.
  const tels = await nav.locator('a[href^="tel:"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')))
  check(tels.includes('tel:+919360733579') && tels.includes('tel:+919360833579'), `click-to-call links for both numbers (${tels.join(', ')})`)

  // 8. Contact form requires name + phone, then builds a WhatsApp message.
  await nav.goto(`${BASE}contact`, { waitUntil: 'networkidle' })
  await nav.getByRole('button', { name: 'Send via WhatsApp' }).click()
  check((await nav.getByRole('alert').textContent())?.includes('name and phone'), 'contact form validates name and phone')
  const person = nav.locator('main').getByText('M. Ravichandran').first()
  check(await person.isVisible(), 'contact page shows the contact person name')
  check((await nav.locator('main a[href="tel:+919360733579"]').count()) === 1, 'contact person number is a click-to-call link')
  const footerLink = await nav.locator('footer a[href="tel:+919360733579"]').count()
  check(footerLink >= 1 && (await nav.locator('footer').getByText('M. Ravichandran').count()) === 1, 'footer shows the contact person with a call link')

  // 9. Mobile menu opens and closes.
  await nav.setViewportSize({ width: 390, height: 844 })
  await nav.goto(BASE, { waitUntil: 'networkidle' })
  await nav.getByRole('button', { name: 'Open menu' }).click()
  check(await nav.getByRole('link', { name: 'Industries' }).first().isVisible(), 'mobile sheet menu opens')
  // Regression: the sheet must fill the viewport below the header (a backdrop-filter on the header once collapsed it to 64px).
  await nav.waitForTimeout(350) // let the slide-in transition finish before measuring
  const sheet = await nav.evaluate(() => {
    const m = document.querySelector('#mobile-menu').getBoundingClientRect()
    const probe = document.elementFromPoint(window.innerWidth / 2, window.innerHeight - 40)
    return { top: Math.round(m.top), height: Math.round(m.height), vh: window.innerHeight, coveredBySheet: !!probe?.closest('#mobile-menu') }
  })
  check(sheet.height >= sheet.vh - sheet.top - 2, `mobile sheet fills the screen (height ${sheet.height}px, viewport ${sheet.vh}px)`)
  check(sheet.coveredBySheet, 'mobile sheet covers the page behind it (no see-through)')
  await nav.screenshot({ path: `${SHOTS}/mobile-menu-open.png` })
  await nav.keyboard.press('Escape')
  await nav.waitForTimeout(250)
  check((await nav.locator('#mobile-menu').getAttribute('aria-hidden')) === 'true', 'mobile sheet menu closes on Escape')
  await nav.getByRole('button', { name: 'Open menu' }).click()
  await nav.locator('#mobile-menu').getByRole('link', { name: 'Products' }).click()
  await nav.waitForURL(/\/products$/)
  check(nav.url().endsWith(`${BASE_PATH}products`), 'mobile menu link navigates and closes the sheet')
  await nav.waitForTimeout(300)
  check((await nav.locator('#mobile-menu').getAttribute('aria-hidden')) === 'true', 'mobile sheet is closed after navigating')
  await nav.close()
} catch (err) {
  failures.push(`QA crashed: ${err.message}`)
  console.error(err)
} finally {
  await browser.close()
  preview.kill()
}

console.log(`\n${failures.length === 0 ? 'ALL CHECKS PASSED' : `${failures.length} CHECK(S) FAILED`}`)
process.exit(failures.length === 0 ? 0 : 1)
