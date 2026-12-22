import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'

export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** The page title. Rendered as the page's h1. */
  title: ReactNode
  /** The section's icon before the title. */
  icon?: ReactNode
  /** Breadcrumbs above the title, on detail pages. */
  breadcrumbs?: ReactNode
  /** Buttons on the right. Keep one primary action, last. */
  actions?: ReactNode
  /** A second row for date range, view switch and other filters. */
  filters?: ReactNode
  /** Quiet text at the end of the filter row, such as "Updated 4 min ago". */
  meta?: ReactNode
}

/** The page icon and title with its actions, and an optional filter bar row. The title is the h1. */
export function PageHeader({ title, icon, breadcrumbs, actions, filters, meta, className, ...props }: PageHeaderProps) {
  return (
    <header className={cx('li-page-header', className)} {...props}>
      {breadcrumbs ? <div className="li-page-header-crumbs">{breadcrumbs}</div> : null}
      <div className="li-page-header-main">
        <div className="li-page-header-title">
          {icon ? <span className="li-page-header-icon">{icon}</span> : null}
          <h1>{title}</h1>
        </div>
        {actions ? <div className="li-page-header-actions">{actions}</div> : null}
      </div>
      {filters || meta ? (
        <div className="li-page-header-filters">
          {filters}
          {meta ? <span className="li-page-header-meta">{meta}</span> : null}
        </div>
      ) : null}
    </header>
  )
}
