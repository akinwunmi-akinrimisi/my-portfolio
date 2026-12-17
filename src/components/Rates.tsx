import type { ReactNode } from 'react'
import {
  naira,
  rateLines,
  terms,
  tierMessage,
  whatsappLink,
  type RateLine,
  type Tier,
} from '../rates'
import { useReveal } from '../hooks'
import { ChatIcon, SectionHeading } from './primitives'

const balancePercent = 100 - terms.depositPercent

function Term({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[6.75rem_1fr] gap-2 text-sm leading-relaxed">
      <dt className="text-secondary">{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

function TierCard({ line, tier, index }: { line: RateLine; tier: Tier; index: number }) {
  const previous = line.tiers[index - 1]
  const deposit = (tier.price * terms.depositPercent) / 100
  const featured = index === 1

  return (
    <div className="metro-stop">
      <span className="metro-node" aria-hidden="true" />
      <article className="reveal card card-hover flex flex-col flex-1 px-6 pt-7 pb-6">
        <h3 className="text-[1.7rem] font-semibold">{tier.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-secondary">{tier.summary}</p>
        <p className="mt-4 font-display font-semibold text-4xl tracking-tight">
          <span className="gradient-text">{naira(tier.price)}</span>
        </p>
        <p className="mt-1 text-sm text-secondary">One price for everything in the package</p>

        <dl className="mt-5 pt-5 space-y-2.5 border-t border-subtle">
          <Term label="Duration">
            {tier.weeks ? `${tier.weeks} weeks` : 'Agreed when we scope the work'}
          </Term>
          <Term label="Payment">
            {naira(deposit)} to start, {naira(tier.price - deposit)} on completion
          </Term>
          <Term label="Maintenance">
            {tier.maintenance ? (
              <>
                Free for the first {terms.freeMaintenanceMonths} months, then{' '}
                {naira(tier.maintenance)} a month
              </>
            ) : (
              'Agreed when we scope the work'
            )}
          </Term>
        </dl>

        <div className="mt-5 pt-5 pb-6 space-y-5 border-t border-subtle">
          {previous && (
            <p className="text-sm font-medium">Everything in {previous.name}, plus:</p>
          )}
          {tier.adds.map((pack) => (
            <div key={pack.name}>
              <h4
                className="font-mono text-xs tracking-[0.12em] uppercase font-medium"
                style={{ color: 'var(--accent-1)' }}
              >
                {pack.name}
              </h4>
              <ul className="mt-3">
                {pack.modules.map((module, i) => (
                  <li key={module.name} className="flex gap-3">
                    <span className="flex flex-col items-center shrink-0 w-3" aria-hidden="true">
                      <span
                        className="mt-1.5 w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: 'var(--accent-1)' }}
                      />
                      {i < pack.modules.length - 1 && (
                        <span
                          className="flex-1 w-px opacity-60"
                          style={{ backgroundColor: 'var(--accent-1)' }}
                        />
                      )}
                    </span>
                    <span className="pb-3">
                      <span className="block text-[15px] font-medium">{module.name}</span>
                      <span className="block text-[13px] leading-relaxed text-secondary">
                        {module.detail}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <a
          href={whatsappLink(tierMessage(line, tier))}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`Ask about ${tier.name} on WhatsApp (opens in a new tab)`}
          className={`mt-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 h-12 font-medium transition-colors duration-300 ${
            featured ? 'text-on-accent' : 'border border-strong hover:border-[var(--accent-1)]'
          }`}
          style={
            featured
              ? { background: 'linear-gradient(120deg, var(--accent-1), var(--accent-2))' }
              : undefined
          }
        >
          <ChatIcon />
          Ask about {tier.name}
        </a>
      </article>
    </div>
  )
}

export function Rates() {
  const ref = useReveal<HTMLElement>()

  return (
    <section ref={ref} id="rates" className="relative pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="shell">
        <SectionHeading
          as="h1"
          eyebrow="Rates"
          title={
            <>
              Start small. Each package <span className="gradient-text">builds on the last</span>
            </>
          }
          lead="Every package includes everything in the one before it, so nothing you pay for early is thrown away when you grow."
        />

        <nav className="reveal mt-8 flex flex-wrap gap-3" aria-label="Packages">
          {rateLines.map((line) => (
            <a
              key={line.id}
              href={`#rates-${line.id}`}
              className="inline-flex items-center rounded-xl border border-strong px-5 h-12 font-medium transition-colors duration-300 hover:border-[var(--accent-1)]"
            >
              {line.title}
            </a>
          ))}
        </nav>

        <dl className="reveal card mt-10 p-6 grid gap-5 sm:grid-cols-3">
          <div>
            <dt className="font-medium">{terms.depositPercent}% before work starts</dt>
            <dd className="mt-1 text-sm leading-relaxed text-secondary">
              The remaining {balancePercent}% is due after completion.
            </dd>
          </div>
          <div>
            <dt className="font-medium">Maintenance</dt>
            <dd className="mt-1 text-sm leading-relaxed text-secondary">
              Monitoring, fixes and small changes once your system is live.
            </dd>
          </div>
          <div>
            <dt className="font-medium">You pay for usage directly</dt>
            <dd className="mt-1 text-sm leading-relaxed text-secondary">
              WhatsApp messages, call minutes and SMS run on your own accounts, at the provider's price.
            </dd>
          </div>
        </dl>

        {rateLines.map((line) => (
          <div key={line.id} id={`rates-${line.id}`} className="mt-16">
            <h2 className="reveal text-2xl sm:text-3xl font-semibold">{line.title}</h2>
            <p className="reveal mt-2 text-base text-secondary">{line.summary}</p>
            <div className="metro mt-12">
              {line.tiers.map((tier, i) => (
                <TierCard key={tier.name} line={line} tier={tier} index={i} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
