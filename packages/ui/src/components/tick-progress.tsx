import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'
import { Delta, type DeltaProps } from './delta.js'
import type { SeriesColor } from './legend-list.js'

const MAX_TICKS = 40

export interface TickProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** Items done. */
  value: number
  /** Items in total. Above 40 the ticks are scaled to fit 40; use ProgressBar for large totals. */
  max: number
  /** What is being counted: "Posts approved". */
  label?: ReactNode
  /** Optional change, shown after the count. */
  change?: Omit<DeltaProps, 'comparison'>
  /**
   * Fill colour, from the data series.
   * @default 'blue'
   */
  color?: SeriesColor
  /**
   * `md` shows the label and count with 24 px ticks. `sm` is ticks and count only, for table rows.
   * @default 'md'
   */
  size?: 'md' | 'sm'
  /** Shows a placeholder in the component's shape while data loads. */
  loading?: boolean
}

/** A count of items as a row of ticks with the total: 12 of 32. */
export function TickProgress({ value, max, label, change, color = 'blue', size = 'md', loading = false, className, ...props }: TickProgressProps) {
  const total = Math.max(0, Math.round(max))
  const done = Math.min(Math.max(0, Math.round(value)), total)
  const ticks = Math.min(total, MAX_TICKS)
  const filled = total ? Math.round((done / total) * ticks) : 0
  if (loading) {
    // Only the empty ticks, so the row keeps its width
    return (
      <div className={cx('li-tick-progress', className)} data-size={size} data-color={color} data-loading="" aria-busy="true" {...props}>
        <div className="li-tick-row" aria-hidden="true">{Array.from({ length: ticks }, (_, i) => <span key={i} />)}</div>
      </div>
    )
  }
  return (
    <div className={cx('li-tick-progress', className)} data-size={size} data-color={color} {...props}>
      {label && size === 'md' ? <span className="li-tick-label">{label}</span> : null}
      <div className="li-tick-head">
        <span className="li-tick-count" aria-hidden="true">
          {done}
          <span>/{total}</span>
        </span>
        {change && size === 'md' ? <Delta {...change} /> : null}
      </div>
      <div className="li-tick-row" role="img" aria-label={`${done} of ${total}`}>
        {Array.from({ length: ticks }, (_, i) => (
          <span key={i} data-filled={i < filled || undefined} />
        ))}
      </div>
    </div>
  )
}
