import { useReveal } from '../hooks'
import { ArrowIcon } from './primitives'

/** The last thing before Contact: one obvious place to go next. */
export function NextPage({ title, label, href }: { title: string; label: string; href: string }) {
  const ref = useReveal<HTMLElement>()
  return (
    <section ref={ref} className="relative py-14 sm:py-16 border-t border-subtle">
      <div className="shell">
        <a
          href={href}
          className="reveal group flex flex-wrap items-center justify-between gap-x-8 gap-y-4"
        >
          <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
            {title}
          </span>
          <span
            className="inline-flex items-center gap-2 min-h-11 font-medium"
            style={{ color: 'var(--accent-1)' }}
          >
            {label}
            <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </a>
      </div>
    </section>
  )
}
