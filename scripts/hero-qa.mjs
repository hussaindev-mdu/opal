// Hero QA against the built site (npm run build && npm run hero-qa).
// Checks scroll-state screenshots, canvas sizing, which frame set loads per width,
// reduced-motion poster fallback, console errors, LCP and first-frame timing.
import { chromium } from 'playwright'
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'

const PORT = 4174
const BASE_PATH = process.env.BASE_PATH ?? `/${process.env.REPO_NAME ?? 'opal'}/`
const BASE = `http://localhost:${PORT}${BASE_PATH}`
const SHOTS = 'screenshots'
mkdirSync(SHOTS, { recursive: true })

const failures = []
const check = (cond, msg) => {
  if (!cond) failures.push(msg)
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`)
}

const preview = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' })
await sleep(3000)
const browser = await chromium.launch({ channel: process.env.QA_CHANNEL ?? 'chrome', args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] })

const initLcp = () => {
  window.__lcp = 0
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) window.__lcp = e.startTime
  }).observe({ type: 'largest-contentful-paint', buffered: true })
  // Records when the canvas first has painted pixels (first frame visible).
  window.__firstFrame = null
  const poll = () => {
    const c = document.querySelector('canvas')
    if (c && window.__firstFrame === null) {
      const ctx = c.getContext('2d')
      const d = ctx && c.width ? ctx.getImageData(c.width >> 1, c.height >> 1, 1, 1).data : null
      if (d && d[3] > 0) window.__firstFrame = performance.now()
    }
    if (window.__firstFrame === null) setTimeout(poll, 50)
  }
  poll()
}

async function scrollTo(page, frac) {
  await page.evaluate((f) => {
    const section = document.querySelector('section[aria-label="OPAL Scales introduction"]')
    const max = section.offsetHeight - window.innerHeight
    window.scrollTo(0, Math.max(0, max * f))
  }, frac)
  await page.waitForTimeout(700)
}

try {
  for (const [name, width, height, seq] of [
    ['desktop', 1440, 900, 'desktop'],
    ['mobile', 390, 844, 'mobile'],
  ]) {
    const page = await browser.newPage({ viewport: { width, height } })
    await page.addInitScript(initLcp)
    const errors = []
    const requested = new Set()
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
    page.on('request', (r) => {
      const m = r.url().match(/\/hero\/(desktop|mobile)\//)
      if (m) requested.add(m[1])
    })

    await page.goto(BASE, { waitUntil: 'load' })
    await page.waitForFunction(() => window.__firstFrame !== null, null, { timeout: 10000 }).catch(() => {})
    const firstFrame = await page.evaluate(() => window.__firstFrame)
    await page.waitForTimeout(1500)

    check(requested.has(seq) && !requested.has(seq === 'desktop' ? 'mobile' : 'desktop'), `${name} (${width}px) loads only the ${seq} frame set`)

    // Canvas sizing: backing store matches the stage at DPR capped at 2.
    const size = await page.evaluate(() => {
      const c = document.querySelector('canvas')
      const stage = c.parentElement
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      return { w: c.width, h: c.height, expW: Math.round(stage.clientWidth * dpr), expH: Math.round(stage.clientHeight * dpr) }
    })
    check(Math.abs(size.w - size.expW) <= 1 && Math.abs(size.h - size.expH) <= 1, `${name} canvas backing store is ${size.w}×${size.h}, expected ${size.expW}×${size.expH}`)

    for (const frac of [0, 0.5, 1]) {
      await scrollTo(page, frac)
      await page.screenshot({ path: `${SHOTS}/hero-${name}-${frac * 100}.png` })
    }

    const lcp = await page.evaluate(() => window.__lcp)
    check(firstFrame !== null && firstFrame < 2500, `${name} first frame visible at ${Math.round(firstFrame ?? -1)}ms (target < 2500ms)`)
    console.log(`INFO  ${name} LCP ${Math.round(lcp)}ms`)

    const real = errors.filter((e) => !/fonts\.(googleapis|gstatic)/.test(e))
    check(real.length === 0, `${name} has no console errors${real.length ? ': ' + real.join(' | ') : ''}`)
    await page.close()
  }

  // Reduced motion: poster image, no canvas, no pinned scroll height.
  const rm = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await rm.emulateMedia({ reducedMotion: 'reduce' })
  await rm.goto(BASE, { waitUntil: 'load' })
  await rm.waitForTimeout(800)
  const rmState = await rm.evaluate(() => ({
    canvas: !!document.querySelector('canvas'),
    poster: document.querySelector('section[aria-label="OPAL Scales introduction"] img')?.getAttribute('src') ?? null,
  }))
  check(!rmState.canvas && rmState.poster?.includes('hero-desktop-poster.jpg'), `reduced motion shows the poster (${rmState.poster})`)
  await rm.close()
} catch (err) {
  failures.push(`hero QA crashed: ${err.message}`)
  console.error(err)
} finally {
  await browser.close()
  preview.kill()
}

console.log(`\n${failures.length === 0 ? 'ALL HERO CHECKS PASSED' : `${failures.length} HERO CHECK(S) FAILED`}`)
process.exit(failures.length === 0 ? 0 : 1)
