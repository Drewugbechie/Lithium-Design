import { cx } from '../cx.js'
import { ExternalIcon } from '../icons.js'
import { HoverCard } from './hover-card.js'

export interface Source {
  /** Page or document title. */
  title: string
  href: string
  /** Where it is from: "stripe.com" or "Handbook". */
  site: string
  /** The passage the claim rests on. */
  excerpt?: string
}

export interface CitationProps {
  /** The number shown, from 1. It matches the source's place in `SourceList`. */
  index: number
  source: Source
  className?: string
}

/** A small numbered link after a claim. Hover or focus shows the source; it opens the page. */
export function Citation({ index, source, className }: CitationProps) {
  return (
    <HoverCard
      {...(className ? { className } : {})}
      content={<span className="li-citation-card"><span className="li-note">{source.site}</span><span className="li-strong">{source.title}</span>{source.excerpt ? <span className="li-citation-excerpt">“{source.excerpt}”</span> : null}</span>}
    >
      <a className="li-citation" href={source.href} target="_blank" rel="noreferrer" aria-label={`Source ${index}: ${source.title}, opens in a new tab`}>{index}</a>
    </HoverCard>
  )
}

export interface SourceListProps {
  sources: Source[]
  /** @default 'Sources' */
  label?: string
  className?: string
}

/** Every source behind a reply, numbered to match the citations in it. */
export function SourceList({ sources, label = 'Sources', className }: SourceListProps) {
  return (
    <div className={cx('li-sources', className)}>
      <p className="li-note">{label}</p>
      <ol>
        {sources.map((source, index) => (
          <li key={source.href}>
            <a href={source.href} target="_blank" rel="noreferrer">
              <span className="li-citation" aria-hidden="true">{index + 1}</span>
              <span className="li-sources-title">{source.title}</span>
              <span className="li-note">{source.site}</span>
              <ExternalIcon size={14} />
              <span className="li-visually-hidden">, opens in a new tab</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}
