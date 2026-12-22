import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'
import { Skeleton } from './skeleton.js'
import { Delta, type DeltaProps } from './delta.js'

export type SeriesColor = 'blue' | 'teal' | 'orange' | 'purple' | 'pink'

export interface LegendItem {
  /** Series name, as text. */
  name: string
  /** Share of the total, 0 to 100. */
  share: number
  /** The value, already formatted: "$3,420". */
  value: ReactNode
  /** Series colour; match the chart. Never red or green. */
  color: SeriesColor
  /** Optional change, shown with Delta. */
  change?: Omit<DeltaProps, 'comparison'>
}

export interface LegendListProps extends HTMLAttributes<HTMLUListElement> {
  /** One row per series, five at most. Group the rest as Other. */
  items: LegendItem[]
  /**
   * Orders rows by share, largest first.
   * @default true
   */
  sort?: boolean
  /** Shows a placeholder in the component's shape while data loads. */
  loading?: boolean
}

/** Rows with a series dot, name, share and value, for the legend under a chart. */
export function LegendList({ items, sort = true, loading = false, className, ...props }: LegendListProps) {
  const rows = sort ? [...items].sort((a, b) => b.share - a.share) : items
  if (loading) {
    return (
      <ul className={cx('li-legend-list', className)} aria-busy="true" {...props}>
        {['86%', '72%', '78%'].map((width) => <li key={width} className="li-legend-row" data-loading=""><Skeleton width={width} /></li>)}
      </ul>
    )
  }
  return (
    <ul className={cx('li-legend-list', className)} {...props}>
      {rows.map((item) => (
        <li key={item.name} className="li-legend-row">
          <span className="li-legend-dot" data-color={item.color} aria-hidden="true" />
          <span className="li-legend-name">{item.name}</span>
          <span className="li-legend-share">{Math.round(item.share)}%</span>
          <span className="li-legend-value">{item.value}</span>
          {item.change ? <Delta className="li-legend-change" {...item.change} /> : null}
        </li>
      ))}
    </ul>
  )
}
