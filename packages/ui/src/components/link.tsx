import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { ArrowRightIcon, ExternalIcon } from '../icons.js'

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  /**
   * `inline` sits in body text and is always underlined. `standalone` is a short destination with an arrow.
   * @default 'inline'
   */
  variant?: 'inline' | 'standalone'
  /**
   * Opens in a new tab, shows an external icon and says so to screen readers.
   * @default false
   */
  external?: boolean
  children: ReactNode
}

/** Inline, standalone and external links on a native anchor. For actions that change data, use Button. */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({ variant = 'inline', external = false, className, children, ...props }, ref) {
  return (
    <a
      ref={ref}
      className={cx('li-link', className)}
      data-variant={variant}
      data-external={external || undefined}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
    >
      {children}
      {external ? <><ExternalIcon size={14} /><span className="li-visually-hidden"> (opens in a new tab)</span></> : variant === 'standalone' ? <ArrowRightIcon size={14} /> : null}
    </a>
  )
})
