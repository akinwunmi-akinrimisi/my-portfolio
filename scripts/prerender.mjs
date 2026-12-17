/**
 * Writes one HTML file per entry in src/pages.json, each with its own title,
 * description and canonical, and bakes the rendered page into it.
 *
 * Why: a Vite SPA ships `<div id="root"></div>` and nothing else. Googlebot does
 * execute JavaScript, but rendering is a deferred second pass, and most other
 * crawlers (Bing, LinkedIn, Slack, AI answer engines) either do not render or do
 * so unreliably. Baking the markup in means every crawler sees the full text on
 * the first request.
 *
 * This is not hydration — React still mounts with createRoot and replaces the
 * markup. The baked HTML exists for crawlers and for a faster first paint; the
 * reveal classes it carries stay hidden only when the `js` class is present, so
 * a non-JS reader sees everything.
 */
import { chromium } from 'playwright'
import { createServer } from 'node:http'
import { readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { extname, join, normalize } from 'node:path'

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
const PORT = 4399
const ORIGIN = 'https://akinwunmi-akinrimisi.netlify.app'
const PAGES = JSON.parse(await readFile(new URL('../src/pages.json', import.meta.url), 'utf8'))

/*
 * Page shells first, before any browser is needed, so every address exists even
 * on a machine that cannot prerender. Each replacement must match exactly once:
 * a silent miss would publish four pages all claiming to be the home page.
 */
const JSON_LD = /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const template = await readFile(join(DIST, 'index.html'), 'utf8')

for (const p of PAGES) {
  if (p.key === 'home') continue
  const url = ORIGIN + p.path
  let html = template
  const set = (pattern, value) => {
    const hits = html.match(new RegExp(pattern.source, 'g')) ?? []
    if (hits.length !== 1) throw new Error(`${p.file}: ${pattern} matched ${hits.length} times`)
    html = html.replace(pattern, (_, before, _old, after) => before + value + after)
  }
  set(/(<title>)([^<]*)(<\/title>)/, esc(p.title))
  set(/(name="description"\s+content=")([^"]*)(")/, esc(p.description))
  set(/(rel="canonical" href=")([^"]*)(")/, url)
  set(/(property="og:title" content=")([^"]*)(")/, esc(p.title))
  set(/(property="og:description"\s+content=")([^"]*)(")/, esc(p.description))
  set(/(property="og:url" content=")([^"]*)(")/, url)
  set(/(name="twitter:title" content=")([^"]*)(")/, esc(p.title))
  set(/(name="twitter:description"\s+content=")([^"]*)(")/, esc(p.description))

  // The person and the site are the same on every page; only the page node differs.
  const data = JSON.parse(template.match(JSON_LD)[2])
  const node = data['@graph'].find((n) => n['@type'] === 'ProfilePage')
  Object.assign(node, { '@id': `${url}#page`, url, name: p.title })
  if (p.key !== 'about') {
    node['@type'] = 'WebPage'
    node.about = node.mainEntity
    delete node.mainEntity
  }
  set(JSON_LD, JSON.stringify(data))

  await writeFile(join(DIST, p.file), html, 'utf8')
}

const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
}

const server = createServer(async (req, res) => {
  const url = decodeURIComponent((req.url || '/').split('?')[0])
  const known = PAGES.find((p) => p.path === url)
  const rel = known ? known.file : normalize(url).replace(/^[/\\]+/, '')
  const file = join(DIST, rel)
  if (!existsSync(file)) {
    res.writeHead(404)
    res.end('not found')
    return
  }
  res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' })
  res.end(await readFile(file))
})

await new Promise((resolve) => server.listen(PORT, resolve))

/*
 * A CI build container (Vercel's, for instance) has the playwright package but
 * not the Chromium binary. Failing the whole build over a progressive
 * enhancement would be the wrong trade — warn loudly and ship un-prerendered
 * rather than shipping nothing.
 */
let browser
try {
  browser = await chromium.launch()
} catch (err) {
  console.warn('\n⚠️  Prerender SKIPPED — could not launch Chromium.')
  console.warn(`   ${String(err).split('\n')[0]}`)
  console.warn('   The build is valid but ships an empty #root, so crawlers that do')
  console.warn('   not execute JavaScript will see no content.')
  console.warn('   Fix on CI with: npx playwright install --with-deps chromium\n')
  server.close()
  process.exit(0)
}

for (const p of PAGES) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))

  await page.goto(`http://localhost:${PORT}${p.path}`, { waitUntil: 'networkidle' })
  await page.waitForSelector('#root h1', { timeout: 30000 })

  // Mark every reveal as visible in the baked markup. A crawler that does execute
  // JS but bails before IntersectionObserver fires would otherwise index a page of
  // elements sitting at opacity 0.
  await page.evaluate(() => {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'))
    document.querySelectorAll('[style*="transition-delay"]').forEach((el) => {
      el.style.transitionDelay = ''
    })
  })

  const { rendered, textLength } = await page.evaluate(() => {
    const root = document.getElementById('root')
    return { rendered: root.innerHTML, textLength: root.innerText.length }
  })
  await page.close()

  if (errors.length) {
    console.error(`Page errors during prerender of ${p.path}:\n  ` + errors.join('\n  '))
    process.exitCode = 1
  }
  if (textLength < 1500) {
    console.error(`${p.path} produced only ${textLength} characters of text — refusing to write.`)
    process.exitCode = 1
    continue
  }

  const file = join(DIST, p.file)
  const html = await readFile(file, 'utf8')
  // A function, so a "$" in the page text is not read as a replacement pattern.
  const out = html.replace('<div id="root"></div>', () => `<div id="root">${rendered}</div>`)
  if (out === html) {
    console.error(`${p.file}: could not find <div id="root"></div> to inject into.`)
    process.exitCode = 1
    continue
  }
  await writeFile(file, out, 'utf8')
  console.log(
    `${p.file}: ${textLength.toLocaleString()} characters, ${(out.length / 1024).toFixed(1)} KB`,
  )
}

await browser.close()
server.close()
