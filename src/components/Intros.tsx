import type { ReactNode } from 'react'
import { profile } from '../content'
import { useReveal } from '../hooks'
import { SectionHeading } from './primitives'

const buttonLink =
  'inline-flex items-center gap-2 rounded-xl border border-strong px-5 h-12 font-medium transition-colors duration-300 hover:border-[var(--accent-1)]'

function Intro({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string
  title: ReactNode
  lead: string
  children: ReactNode
}) {
  const ref = useReveal<HTMLElement>()
  return (
    <section ref={ref} className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div className="absolute inset-0 canvas-grid opacity-60" aria-hidden="true" />
      <div className="shell relative">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} lead={lead} />
        <div className="reveal mt-8 flex flex-wrap gap-3">{children}</div>
      </div>
    </section>
  )
}

export function WorkIntro() {
  return (
    <Intro
      eyebrow="Work"
      title={
        <>
          Products you can visit, and systems that <span className="gradient-text">run on their own</span>
        </>
      }
      lead="Three live platforms you can open right now, then five automation systems that took over work people used to do by hand."
    >
      <a href="#platforms" className={buttonLink}>
        Live platforms
      </a>
      <a href="#work" className={buttonLink}>
        Automation systems
      </a>
    </Intro>
  )
}

export function AboutIntro() {
  return (
    <Intro
      eyebrow="About"
      title={
        <>
          The engineer <span className="gradient-text">behind the automation</span>
        </>
      }
      lead="I'm a Cloud DevOps engineer in Lagos with three Amazon Web Services (AWS) certifications. I build the cloud setup that software runs on, and the AI automation that sits on top of it."
    >
      <a href={profile.cv} download className={buttonLink}>
        Download CV
      </a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className={buttonLink}>
        LinkedIn
      </a>
      <a href={profile.github} target="_blank" rel="noreferrer noopener" className={buttonLink}>
        GitHub
      </a>
    </Intro>
  )
}
