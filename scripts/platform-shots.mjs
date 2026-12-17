// Captures the public landing page of each platform for the Platforms section.
// Public pages only: nothing here signs in. Output is converted by images.py.
import { chromium } from 'playwright'

const OUT = process.env.OUT ?? './shots'
const SITES = {
  lms: 'https://learn.cloudboosta.com',
  website: 'https://www.cloudboosta.com',
  cloudoptics: 'https://cloudoptics.cloudboosta.com',
}

const browser = await chromium.launch()
for (const [id, url] of Object.entries(SITES)) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  const res = await page.goto(url, { waitUntil: 'load', timeout: 60000 })
  await page.waitForTimeout(3500)
  // Decline any cookie prompt so it is neither accepted nor photographed.
  const decline = page.getByRole('button', { name: 'Decline' })
  if (await decline.count()) {
    await decline.first().click()
    await page.waitForTimeout(800)
  }
  await page.screenshot({ path: `${OUT}/platform-${id}.png` })
  console.log(id, res.status(), page.url(), '|', await page.title())
  await page.close()
}
await browser.close()
