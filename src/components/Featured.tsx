import type { ReactNode } from 'react'
import { platforms, projects } from '../content'
import { useReveal } from '../hooks'
import { ArrowIcon, SectionHeading } from './primitives'

const cloudoptics = platforms.find((p) => p.id === 'cloudoptics')!
const lms = platforms.find((p) => p.id === 'lms')!
const voice = projects.find((p) => p.id === 'ai-voice-sales-agent')!

function FeaturedCard({
  href,
  kind,
  name,
  summary,
  children,
}: {
  href: string
  kind: string
  name: string
  summary: string
  children: ReactNode
}) {
  return (
    <a
      href={href}
      className="reveal card card-hover spotlight relative overflow-hidden flex flex-col"
    >
      <div className="aspect-[16/10] overflow-hidden border-b border-subtle bg-sunken">
        {children}
      </div>
      <div className="p-6">
        <p className="font-mono text-xs tracking-[0.12em] uppercase text-secondary">{kind}</p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight">{name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-secondary">{summary}</p>
      </div>
    </a>
  )
}

function Shot({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt=""
      width={960}
      height={600}
      loading="lazy"
      decoding="async"
      className="block w-full h-full object-cover"
    />
  )
}

/** The voice agent has no public page to photograph, so its call path is drawn. */
function CallPath() {
  const steps = voice.flow.slice(0, 5)
  return (
    <div className="h-full canvas-grid flex flex-col justify-center px-8" aria-hidden="true">
      {steps.map((step, i) => (
        <span key={step} className="flex gap-3.5">
          <span className="flex flex-col items-center w-3">
            <span
              className="mt-1.5 w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: 'var(--accent-1)' }}
            />
            {i < steps.length - 1 && (
              <span className="flex-1 w-px opacity-60" style={{ backgroundColor: 'var(--accent-1)' }} />
            )}
          </span>
          <span className={`font-mono text-[13px] ${i < steps.length - 1 ? 'pb-3' : ''}`}>{step}</span>
        </span>
      ))}
    </div>
  )
}

export function Featured() {
  const ref = useReveal<HTMLElement>()

  return (
    <section ref={ref} id="featured" className="relative py-24 sm:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Built, launched and <span className="gradient-text">working today</span>
            </>
          }
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <FeaturedCard
            href="/work#platforms"
            kind={cloudoptics.kind}
            name={cloudoptics.name}
            summary="Finds savings on an AWS bill and shows the risk of each change and how to undo it."
          >
            <Shot src={cloudoptics.shot} />
          </FeaturedCard>
          <FeaturedCard href="/work#work" kind={voice.domain} name={voice.name} summary={`${voice.tagline}.`}>
            <CallPath />
          </FeaturedCard>
          <FeaturedCard
            href="/work#platforms"
            kind={lms.kind}
            name={lms.name}
            summary="Online courses with hands-on cloud labs and a screen recording for each step."
          >
            <Shot src={lms.shot} />
          </FeaturedCard>
        </div>
        <a
          href="/work"
          className="reveal group mt-10 w-fit inline-flex items-center gap-2 min-h-11 font-medium"
          style={{ color: 'var(--accent-1)' }}
        >
          See all the work
          <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  )
}
