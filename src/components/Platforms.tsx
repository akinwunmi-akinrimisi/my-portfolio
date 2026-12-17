import { platforms } from '../content'
import { useReveal } from '../hooks'
import { Chip, SectionHeading } from './primitives'

export function Platforms() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="platforms"
      className="relative py-24 sm:py-32 bg-sunken border-y border-subtle"
    >
      <div className="shell">
        <SectionHeading
          eyebrow="Platforms"
          title={
            <>
              Platforms I designed and <span className="gradient-text">launched</span>
            </>
          }
          lead="Full products, each live at its own web address. Open any of them."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {platforms.map((p) => (
            <article
              key={p.id}
              className="reveal card card-hover spotlight relative overflow-hidden flex flex-col"
            >
              <img
                src={p.shot}
                alt={`Public landing page of ${p.name}`}
                width={960}
                height={600}
                loading="lazy"
                decoding="async"
                className="block w-full h-auto border-b border-subtle"
              />
              <div className="p-6 flex flex-col flex-1">
                <p className="font-mono text-xs tracking-[0.12em] uppercase text-secondary">
                  {p.kind}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{p.name}</h3>
                <ul className="mt-4 space-y-2.5">
                  {p.facts.map((fact) => (
                    <li key={fact} className="flex gap-3 text-sm leading-relaxed text-secondary">
                      <span
                        className="mt-[0.55rem] shrink-0 w-1 h-1 rounded-full"
                        style={{ backgroundColor: 'var(--accent-1)' }}
                        aria-hidden="true"
                      />
                      {fact}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 mb-4 flex flex-wrap gap-1.5">
                  {p.stack.map((tech) => (
                    <Chip key={tech}>{tech}</Chip>
                  ))}
                </div>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Visit ${p.name}, ${p.host} (opens in a new tab)`}
                  className="mt-auto w-fit inline-flex items-center gap-2 min-h-11 text-[15px] font-medium underline decoration-1 underline-offset-4 transition-opacity duration-300 hover:opacity-75"
                  style={{ color: 'var(--accent-1)' }}
                >
                  {p.host} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
