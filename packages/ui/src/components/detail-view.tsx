import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'

export interface DetailViewProps extends HTMLAttributes<HTMLDivElement> {
  /** The summary list on the left, usually a DescriptionList in a Card. */
  summary: ReactNode
  /**
   * Accessible name of the summary region.
   * @default 'Summary'
   */
  summaryLabel?: string
  /** Details, a note and line items. */
  children: ReactNode
  /** The primary action, pinned bottom right: usually a SplitButton. */
  action?: ReactNode
  /**
   * Element for the details. Use `div` when the page already has a main landmark.
   * @default 'main'
   */
  mainAs?: 'main' | 'div'
}

/** A record's page: a 260 px summary on the left, details on the right and a floating primary action. */
export function DetailView({ summary, summaryLabel = 'Summary', children, action, mainAs = 'main', className, ...props }: DetailViewProps) {
  const Main = mainAs
  return (
    <div className={cx('li-detail-view', className)} data-has-action={action ? '' : undefined} {...props}>
      <aside className="li-detail-summary" aria-label={summaryLabel}>
        {summary}
      </aside>
      <Main className="li-detail-main">{children}</Main>
      {action ? <div className="li-detail-action">{action}</div> : null}
    </div>
  )
}
