import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Says what is missing: "No campaigns yet". */
  title: ReactNode
  /** One line on why it is empty or what happens next. */
  description?: ReactNode
  /** Glyph for the front illustration card, usually the section's icon. Page size only. */
  icon?: ReactNode
  /** One primary next step, plus an optional secondary. */
  actions?: ReactNode
  /**
   * `page` has the stacked card illustration. `compact` fits inside a card or table: two short lines and at most one small button.
   * @default 'page'
   */
  size?: 'page' | 'compact'
  /**
   * Heading level of the title, to fit the page outline.
   * @default 3
   */
  headingLevel?: 2 | 3 | 4
}

/** Tells people what is missing and the one thing to do next. Show it only after loading finishes. */
export function EmptyState({ title, description, icon, actions, size = 'page', headingLevel = 3, className, ...props }: EmptyStateProps) {
  const Heading = `h${headingLevel}` as 'h3'
  return (
    <div className={cx('li-empty-state', className)} data-size={size} {...props}>
      {size === 'page' ? (
        <div className="li-create-cards li-empty-cards" aria-hidden="true">
          <span />
          <span />
          <span>{icon}</span>
        </div>
      ) : null}
      <Heading className="li-empty-title">{title}</Heading>
      {description ? <p className="li-empty-text">{description}</p> : null}
      {actions ? <div className="li-empty-actions">{actions}</div> : null}
    </div>
  )
}
