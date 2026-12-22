import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'

export interface DescriptionItem {
  /** The label. */
  label: ReactNode
  /** The value. Leave it out to show the empty text. */
  value?: ReactNode
}

export interface DescriptionListProps extends HTMLAttributes<HTMLDListElement> {
  /** Label and value pairs for one record. */
  items: DescriptionItem[]
  /**
   * `split` puts labels left and values right. `stacked` puts the label above the value, for narrow columns.
   * @default 'split'
   */
  layout?: 'split' | 'stacked'
  /**
   * Hairlines between rows.
   * @default true
   */
  dividers?: boolean
  /**
   * Shown in place of a missing value, so screen readers have something to read.
   * @default 'Not set'
   */
  emptyText?: string
}

/** Label and value pairs for one record. Uses dl, dt and dd. */
export function DescriptionList({ items, layout = 'split', dividers = true, emptyText = 'Not set', className, ...props }: DescriptionListProps) {
  return (
    <dl className={cx('li-description-list', className)} data-layout={layout} data-dividers={dividers || undefined} {...props}>
      {items.map((item, i) => {
        const empty = item.value === undefined || item.value === null || item.value === ''
        return (
          <div key={i} className="li-description-row">
            <dt>{item.label}</dt>
            <dd data-empty={empty ? '' : undefined}>{empty ? emptyText : item.value}</dd>
          </div>
        )
      })}
    </dl>
  )
}
