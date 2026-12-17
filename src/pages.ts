import pages from './pages.json'

/*
 * Four real HTML files, not client-side routes: links are ordinary links, every
 * address is prerendered, and unknown paths still return a true 404. pages.json
 * is shared with scripts/prerender.mjs, which writes one file per entry.
 */
export type PageKey = 'home' | 'work' | 'rates' | 'about'

export function currentPage(pathname: string): PageKey {
  const path = pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/'
  return (pages.find((p) => p.path === path)?.key ?? 'home') as PageKey
}

export const navItems = pages.filter((p) => p.key !== 'home')

/** Anchors from the single-page version, so links already shared keep working. */
const movedAnchors: Record<string, string> = {
  '#work': '/work#work',
  '#platforms': '/work',
  '#rates': '/rates',
  '#rates-ecommerce': '/rates#rates-ecommerce',
  '#rates-automation': '/rates#rates-automation',
  '#process': '/rates#process',
  '#cloud': '/about#cloud',
  '#experience': '/about#experience',
}

export function movedAnchor(page: PageKey, hash: string): string | undefined {
  return page === 'home' ? movedAnchors[hash] : undefined
}
