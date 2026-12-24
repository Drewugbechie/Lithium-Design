'use client'

import type { HTMLAttributes } from 'react'
import { useChartColumns } from '../chart.js'
import { defaultFormat } from '../format.js'
import { cx } from '../cx.js'
import type { SeriesColor } from './legend-list.js'

export interface DotMatrixDatum {
  /** Date or period label: "Jul 6". */
  label: string
  /** The value. */
  value: number
}

export interface DotMatrixChartProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** One column per period, for long series. */
  data: DotMatrixDatum[]
  /** A text summary with the range: "Daily revenue over 30 days, rising from $280 to $920". */
  summary: string
  /**
   * Dots per column.
   * @default 12
   */
  rows?: number
  /** Value of a full column. Defaults to the largest value. */
  max?: number
  /**
   * One series colour.
   * @default 'blue'
   */
  color?: SeriesColor
  /** Formats values for tooltips and names. */
  formatValue?: (value: number) => string
  /**
   * Evenly spaced date labels under the grid; 0 hides them.
   * @default 5
   */
  labelCount?: number
}

/** Bars drawn as 6 px dots on a full grid of empty dots. Columns are reachable with the arrow keys. */
export function DotMatrixChart({ data, summary, rows = 12, max, color = 'blue', formatValue = defaultFormat, labelCount = 5, className, ...props }: DotMatrixChartProps) {
  const top = max ?? (Math.max(0, ...data.map((d) => d.value)) || 1)
  const { tip, column, onKeyDown } = useChartColumns(data.length, data.length - 1)
  const marks = labelCount > 1 && data.length > 1 ? Array.from({ length: labelCount }, (_, i) => data[Math.round((i * (data.length - 1)) / (labelCount - 1))]!.label) : []
  return (
    <div className={cx('li-dot-matrix', className)} data-color={color} {...props}>
      <div role="group" aria-label={summary} className="li-dot-grid" onKeyDown={onKeyDown}>
        {data.map((d, i) => {
          const filled = Math.round((Math.min(d.value, top) / top) * rows)
          return (
            <button key={`${d.label}-${i}`} type="button" className="li-dot-column" aria-label={`${d.label}, ${formatValue(d.value)}`} {...column(i)}>
              {tip === i ? (
                <span className="li-chart-tip" aria-hidden="true">
                  {d.label} · {formatValue(d.value)}
                </span>
              ) : null}
              {Array.from({ length: rows }, (_, r) => (
                <span key={r} data-filled={r < filled || undefined} />
              ))}
            </button>
          )
        })}
      </div>
      {marks.length ? (
        <div className="li-dot-labels" aria-hidden="true">
          {marks.map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
      ) : null}
    </div>
  )
}
