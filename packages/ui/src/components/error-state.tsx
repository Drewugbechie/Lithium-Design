import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'
import { ErrorIcon, LockIcon, RefreshIcon, SearchIcon } from '../icons.js'
import { Button } from './button.js'

type ErrorKind = 'failed' | 'not-found' | 'no-access'

const defaults: Record<ErrorKind, { title: string; description: string }> = {
  failed: { title: 'We could not load this', description: 'Your data is safe. This is usually a short connection problem.' },
  'not-found': { title: 'We cannot find that page', description: 'It may have moved, or the link may be old. Check the address or go back to the overview.' },
  'no-access': { title: 'You do not have access', description: 'Ask a workspace owner to give you access.' },
}

export interface ErrorStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'role'> {
  /**
   * What went wrong. Sets the icon, its tint and the default copy.
   * @default 'failed'
   */
  kind?: ErrorKind
  /** Says what happened, not whose fault it is. Defaults to copy for the kind. */
  title?: ReactNode
  /** Says the data is safe and what usually causes it. Defaults to copy for the kind. */
  description?: ReactNode
  /** Shows Try again as the primary action. */
  onRetry?: () => void
  /**
   * Shows the retry button as busy.
   * @default false
   */
  retrying?: boolean
  /**
   * Label of the retry button.
   * @default 'Try again'
   */
  retryLabel?: string
  /** Other recovery actions, such as Status page, Go to overview or Request access. */
  actions?: ReactNode
  /**
   * `page` replaces the content area. `compact` is one row inside a card or table.
   * @default 'page'
   */
  size?: 'page' | 'compact'
  /**
   * Heading level of the title, to fit the page outline. Page size only.
   * @default 3
   */
  headingLevel?: 2 | 3 | 4
}

/** Replaces content that failed to load, was not found or is not allowed, and offers a way to recover. Keep the page shell around it. */
export function ErrorState({ kind = 'failed', title, description, onRetry, retrying = false, retryLabel = 'Try again', actions, size = 'page', headingLevel = 3, className, ...props }: ErrorStateProps) {
  const copy = defaults[kind]
  const Glyph = kind === 'not-found' ? SearchIcon : kind === 'no-access' ? LockIcon : ErrorIcon
  const retry = onRetry ? (
    <Button variant={size === 'page' ? 'ink' : 'secondary'} size={size === 'page' ? 'md' : 'sm'} leadingIcon={size === 'page' && !retrying ? <RefreshIcon /> : undefined} loading={retrying} onClick={onRetry}>
      {retrying ? 'Trying again' : retryLabel}
    </Button>
  ) : null
  if (size === 'compact') {
    return (
      <div role="alert" className={cx('li-error-state', className)} data-size="compact" data-kind={kind} {...props}>
        <Glyph size={18} className="li-error-icon" />
        <div className="li-error-copy">
          <span className="li-error-title">{title ?? copy.title}</span>
          <span className="li-error-text">{description ?? copy.description}</span>
        </div>
        {actions}
        {retry}
      </div>
    )
  }
  const Heading = `h${headingLevel}` as 'h3'
  return (
    <div role="alert" className={cx('li-error-state', className)} data-size="page" data-kind={kind} {...props}>
      <span className="li-error-tile">
        <Glyph size={22} />
      </span>
      <Heading className="li-error-title">{title ?? copy.title}</Heading>
      <p className="li-error-text">{description ?? copy.description}</p>
      {actions || retry ? (
        <div className="li-error-actions">
          {actions}
          {retry}
        </div>
      ) : null}
    </div>
  )
}
