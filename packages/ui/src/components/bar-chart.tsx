'use client'

import type { HTMLAttributes } from 'react'
import { useChartColumns } from '../chart.js'
import { defaultFormat } from '../format.js'
import { cx } from '../cx.js'

export interface BarChartDatum {
  /** Short axis label: "Mon", "Aug". */
  label: string
  /** The value. */
  value: number
}

export interface BarChartProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Five to twelve bars. Above that, use DotMatrixChart. */
  data: BarChartDatum[]
  /** Accessible name of the chart: "Revenue by day". */
  label: string
  /** Index of the highlighted bar. Defaults to the latest. */
  highlight?: number
  /** Formats values for tooltips and names. */
  formatValue?: (value: number) => string
  /**
   * Plot height in px.
   * @default 150
   */
  height?: number
}

/** Rounded bars with the current period in brand blue. Each bar is a button named with its value; arrows move between them. */
export function BarChart({ data, label, highlight, formatValue = defaultFormat, height = 150, className, style, ...props }: BarChartProps) {
  const hi = highlight ?? data.length - 1
  const max = Math.max(0, ...data.map((d) => d.value)) || 1
  const { tip, column, onKeyDown } = useChartColumns(data.length, hi)
  return (
    <div role="group" aria-label={label} className={cx('li-bar-chart', className)} style={{ ...style, ['--li-chart-height' as string]: `${height}px` }} onKeyDown={onKeyDown} {...props}>
      {data.map((d, i) => (
        <button key={d.label} type="button" className="li-bar-column" aria-label={`${d.label}, ${formatValue(d.value)}`} data-highlight={i === hi || undefined} {...column(i)}>
          <span className="li-bar-plot">
            {tip === i ? (
              <span className="li-chart-tip" aria-hidden="true">
                {formatValue(d.value)}
              </span>
            ) : null}
            <span className="li-bar" style={{ height: `${Math.max(2, (d.value / max) * 100)}%` }} />
          </span>
          <span className="li-bar-label" aria-hidden="true">
            {d.label}
          </span>
        </button>
      ))}
    </div>
  )
}
