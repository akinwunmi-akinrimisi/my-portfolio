/** Fails on any CSP violation, console error or third-party request, per page. */
import { chromium } from 'playwright'

const TARGET = process.env.TARGET || 'http://localhost:4321'
const origin = new URL(TARGET).origin
const browser = await chromium.launch()
let failed = false

for (const path of ['/', '/work', '/rates', '/about']) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const violations = []
  const errors = []
  const foreign = new Set()
  page.on('console', (m) => {
    const text = m.text()
    if (/Content Security Policy|Refused to/i.test(text)) violations.push(text)
    else if (m.type() === 'error') errors.push(text)
  })
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('request', (r) => {
    const url = new URL(r.url())
    if (url.origin !== origin && url.protocol !== 'data:') foreign.add(url.origin)
  })
  await page.goto(TARGET + path, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)

  const problems = [...violations, ...errors, ...foreign]
  if (problems.length) failed = true
  console.log(
    `${problems.length ? 'FAIL' : 'PASS'}  ${path}  CSP ${violations.length}, errors ${errors.length}, third-party ${foreign.size}`,
  )
  problems.slice(0, 5).forEach((p) => console.log(`      ${p}`))
  await page.close()
}

await browser.close()
process.exit(failed ? 1 : 0)
