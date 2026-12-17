import type { ReactNode } from 'react'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Metrics } from './components/Metrics'
import { Featured } from './components/Featured'
import { Offers } from './components/Offers'
import { WorkIntro, AboutIntro } from './components/Intros'
import { Work } from './components/Work'
import { Platforms } from './components/Platforms'
import { Rates } from './components/Rates'
import { Cloud } from './components/Cloud'
import { Process } from './components/Process'
import { Toolbelt } from './components/Toolbelt'
import { Experience } from './components/Experience'
import { NextPage } from './components/NextPage'
import { Contact, Footer } from './components/Contact'
import { useHashLanding, useParallax, useSpotlight } from './hooks'
import type { PageKey } from './pages'

const content: Record<PageKey, ReactNode> = {
  home: (
    <>
      <Hero />
      <Metrics />
      <Featured />
      <Offers />
    </>
  ),
  work: (
    <>
      <WorkIntro />
      <Platforms />
      <Work />
      <NextPage title="See what a build like this costs" label="Rates" href="/rates" />
    </>
  ),
  rates: (
    <>
      <Rates />
      <Process />
    </>
  ),
  about: (
    <>
      <AboutIntro />
      <Cloud />
      <Experience />
      <Toolbelt />
      <NextPage title="See the systems this produced" label="Work" href="/work" />
    </>
  ),
}

export default function App({ page }: { page: PageKey }) {
  useSpotlight()
  useParallax()
  useHashLanding()

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-raised focus:px-4 focus:py-2 focus:text-sm focus:border focus:border-strong"
      >
        Skip to content
      </a>

      <Nav page={page} />

      <main id="main" tabIndex={-1} className="outline-none">
        {content[page]}
        <Contact />
      </main>

      <Footer />
    </>
  )
}
