import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'
import { Skeleton } from './skeleton.js'

export interface WidgetCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** The label, top left. Rendered as a heading. */
  label: ReactNode
  /** Optional scope, top right: a region or a period. */
  meta?: ReactNode
  /** The answer, anchored to the bottom: a big number, a short chart or a line of text. */
  children: ReactNode
  /** Makes the whole card a link, for cards that open a report. */
  href?: string
  /**
   * Heading level of the label.
   * @default 3
   */
  headingLevel?: 2 | 3 | 4
  /** Shows a placeholder in the component's shape while data loads. */
  loading?: boolean
}

/** A standalone 20 px radius card with one idea, for home screens and bento grids. Use WidgetGrid for the 3 column layout. */
export function WidgetCard({ label, meta, children, href, headingLevel = 3, loading = false, className, ...props }: WidgetCardProps) {
  const Heading = `h${headingLevel}` as 'h3'
  const inner = (
    <>
      <div className="li-widget-head">
        <Heading className="li-widget-label">{label}</Heading>
        {meta ? <span className="li-widget-meta">{meta}</span> : null}
      </div>
      <div className="li-widget-answer" aria-busy={loading || undefined}>
        {loading ? <span className="li-widget-loading" aria-hidden="true"><Skeleton shape="block" width={44} height={48} /><Skeleton width={32} height={10} /></span> : children}
      </div>
    </>
  )
  return href ? (
    <a href={href} className={cx('li-widget-card', className)} data-link="" {...props}>
      {inner}
    </a>
  ) : (
    <article className={cx('li-widget-card', className)} {...props}>
      {inner}
    </article>
  )
}

export interface WidgetGridProps extends HTMLAttributes<HTMLDivElement> {
  /** Widget cards. */
  children: ReactNode
}

/** Three columns with 20 px gaps; two under 1024 px and one on phones. */
export function WidgetGrid({ className, ...props }: WidgetGridProps) {
  return <div className={cx('li-widget-grid', className)} {...props} />
}
