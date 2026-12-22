import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'
import { CloseIcon, InfoIcon, WarningIcon } from '../icons.js'

export interface BannerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'role'> {
  /** One line on what is happening and what it means for people. */
  children: ReactNode
  /**
   * `info` for news and planned work, `warning` for something already affecting people.
   * @default 'info'
   */
  icon?: 'info' | 'warning'
  /** Optional link, such as Details. Use an anchor so it reads as a link. */
  action?: ReactNode
  /** Shows a Dismiss button when given. Leave it out while the message is still true and people need it. */
  onDismiss?: () => void
  /**
   * Accessible name of the dismiss button.
   * @default 'Dismiss'
   */
  dismissLabel?: string
}

/** A full-width message above the page header for news about the whole product. One banner at a time. */
export function Banner({ children, icon = 'info', action, onDismiss, dismissLabel = 'Dismiss', className, ...props }: BannerProps) {
  const Glyph = icon === 'warning' ? WarningIcon : InfoIcon
  return (
    <div role="status" className={cx('li-banner', className)} {...props}>
      <Glyph className="li-banner-icon" />
      <span className="li-banner-text">{children}</span>
      {action ? <span className="li-banner-action">{action}</span> : null}
      {onDismiss ? (
        <button type="button" className="li-banner-dismiss" aria-label={dismissLabel} onClick={onDismiss}>
          <CloseIcon size={14} />
        </button>
      ) : null}
    </div>
  )
}
