/**
 * Checks what only exists because the site is several pages: each page has one
 * h1 and no skipped heading level, the nav marks the right one, every internal
 * link and #anchor resolves, arriving at an anchor lands on it, and links from
 * the old single-page version forward.
 */
import { chromium } from 'playwright'

const TARGET = process.env.TARGET || 'http://localhost:4321'
const PATHS = ['/', '/work', '/rates', '/about']
const browser = await chromium.launch()
let failures = 0
const check = (label, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? `  — ${detail}` : ''}`)
  if (!ok) failures += 1
}

const ids = new Map()
const links = new Set()
for (const path of PATHS) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 860 } })
  await page.goto(TARGET + path, { waitUntil: 'networkidle' })
  const info = await page.evaluate(() => {
    const levels = [...document.querySelectorAll('h1,h2,h3,h4,h5')].map((h) => +h.tagName[1])
    const all = [...document.querySelectorAll('[id]')].map((e) => e.id)
    return {
      h1: levels.filter((l) => l === 1).length,
      skips: levels.filter((l, i) => i > 0 && l - levels[i - 1] > 1).length,
      current: [...document.querySelectorAll('header [aria-current=page]')].map((a) =>
        a.getAttribute('href'),
      ),
      ids: all,
      duplicateIds: all.length - new Set(all).size,
      links: [...document.querySelectorAll('a')]
        .filter((a) => a.origin === location.origin)
        .map((a) => a.pathname + a.hash),
    }
  })
  ids.set(path, info.ids)
  info.links.forEach((l) => links.add(l))
  check(
    `${path} one h1, no skipped levels, unique ids`,
    info.h1 === 1 && !info.skips && !info.duplicateIds,
    `h1 ${info.h1}, skips ${info.skips}, duplicate ids ${info.duplicateIds}`,
  )
  check(
    `${path} nav marks the current page`,
    String(info.current) === (path === '/' ? '' : path),
    String(info.current) || 'none',
  )
  await page.close()
}

const broken = []
for (const link of links) {
  const [path, hash] = link.split('#')
  const res = await fetch(TARGET + path)
  if (res.status !== 200 || (hash && !ids.get(path)?.includes(hash))) broken.push(link)
}
check('every internal link and anchor resolves', !broken.length, broken.join(', ') || `${links.size} links`)

for (const [from, to, id] of [
  ['/#rates', '/rates', null],
  ['/#platforms', '/work', null],
  ['/#work', '/work#work', 'work'],
  ['/#process', '/rates#process', 'process'],
  ['/#cloud', '/about#cloud', 'cloud'],
  ['/rates#rates-automation', '/rates#rates-automation', 'rates-automation'],
]) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 860 } })
  await page.goto(TARGET + from, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)
  const at = await page.evaluate(
    (i) => ({
      url: location.pathname + location.hash,
      top: i ? Math.round(document.getElementById(i).getBoundingClientRect().top) : 0,
    }),
    id,
  )
  check(`${from} lands on ${to}`, at.url === to && at.top >= -2 && at.top < 140, JSON.stringify(at))
  await page.close()
}

await browser.close()
console.log(failures ? `\n${failures} FAILED` : '\nAll page checks passed.')
process.exit(failures ? 1 : 0)
