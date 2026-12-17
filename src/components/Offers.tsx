import { naira, rateLines } from '../rates'
import { useReveal } from '../hooks'
import { ArrowIcon, SectionHeading } from './primitives'

/** Home-page summary of the rate card. Every figure comes from src/rates.ts. */
export function Offers() {
  const ref = useReveal<HTMLElement>()

  return (
    <section ref={ref} id="offers" className="relative py-24 sm:py-32 bg-sunken border-t border-subtle">
      <div className="shell">
        <SectionHeading
          eyebrow="What I can build for you"
          title={
            <>
              Sell online, or put the whole business <span className="gradient-text">on autopilot</span>
            </>
          }
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {rateLines.map((line) => (
            <a
              key={line.id}
              href={`/rates#rates-${line.id}`}
              className="reveal card card-hover spotlight group relative flex flex-col p-6 sm:p-8"
            >
              <h3 className="text-2xl font-semibold tracking-tight">{line.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-secondary">{line.summary}</p>
              <p className="mt-6 font-display text-3xl font-semibold tracking-tight">
                <span className="text-base font-sans font-normal text-secondary">From </span>
                <span className="gradient-text">{naira(line.tiers[0].price)}</span>
              </p>
              <p className="mt-1 mb-6 text-sm text-secondary">
                {line.tiers.map((t) => t.name).join(', ')}
              </p>
              <span
                className="mt-auto inline-flex items-center gap-2 min-h-11 font-medium"
                style={{ color: 'var(--accent-1)' }}
              >
                Compare packages
                <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
