'use client'

import type { HTMLAttributes } from 'react'
import { useChartColumns } from '../chart.js'
import { defaultFormat } from '../format.js'
import { cx } from '../cx.js'
import { Skeleton } from './skeleton.js'
import type { SeriesColor } from './legend-list.js'

export interface StackedBarDatum {
  /** Axis label: "Mon". */
  label: string
  /** Optional full name for the tooltip and the column's name: "Monday". */
  fullLabel?: string
  /** One value per series, bottom first. */
  values: number[]
  /** Optional signed change per series, in percent, shown in the tooltip. */
  changes?: number[]
}

export interface StackedBarChartProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onSelect'> {
  /** One column per period. */
  data: StackedBarDatum[]
  /** Two or three series, bottom first. */
  series: { name: string; color: SeriesColor }[]
  /** Accessible name of the chart: "Revenue by source". */
  label: string
  /** Formats values for tooltips and names. */
  formatValue?: (value: number) => string
  /** Index of the initially selected column. Defaults to the latest. */
  defaultSelected?: number
  /** Called when a column is selected by click or Enter. */
  onSelect?: (index: number) => void
  /**
   * Plot height in px.
   * @default 170
   */
  height?: number
  /** Shows a placeholder in the component's shape while data loads. */
  loading?: boolean
}

const signed = (n: number) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n)}%`
const spoken = (n: number) => (n > 0 ? `up ${n}%` : n < 0 ? `down ${Math.abs(n)}%` : 'no change')

/** Bars split into series, with a tinted selected column and a tooltip that keyboard focus opens too. */
export function StackedBarChart({ data, series, label, formatValue = defaultFormat, defaultSelected, onSelect, height = 170, loading = false, className, style, ...props }: StackedBarChartProps) {
  const initial = defaultSelected ?? data.length - 1
  const { active, setActive, tip, column, onKeyDown } = useChartColumns(data.length, initial)
  const max = Math.max(0, ...data.map((d) => d.values.reduce((a, b) => a + b, 0))) || 1
  const parts = series.slice(0, 3)
  if (loading) {
    // Placeholder bars at varied heights, the same width as the real columns
    return (
      <div className={cx('li-stacked-chart', className)} style={{ ...style, ['--li-chart-height' as string]: `${height}px` }} aria-busy="true" aria-label={label} {...props}>
        <div className="li-stacked-columns" data-loading="" aria-hidden="true">
          {[55, 75, 70, 92, 88, 50, 98].map((h, i) => <Skeleton key={i} shape="block" height={`${h}%`} />)}
        </div>
      </div>
    )
  }
  return (
    <div className={cx('li-stacked-chart', className)} style={{ ...style, ['--li-chart-height' as string]: `${height}px` }} {...props}>
      <ul className="li-stacked-legend">
        {parts.map((s) => (
          <li key={s.name} data-color={s.color}>
            <span aria-hidden="true" />
            {s.name}
          </li>
        ))}
      </ul>
      <div role="group" aria-label={label} className="li-stacked-columns" onKeyDown={onKeyDown}>
        {data.map((d, i) => {
          const name = d.fullLabel ?? d.label
          const spokenParts = parts.map((s, k) => `${s.name} ${formatValue(d.values[k] ?? 0)}${d.changes?.[k] !== undefined ? `, ${spoken(d.changes[k]!)}` : ''}`).join('; ')
          return (
            <button
              key={`${d.label}-${i}`}
              type="button"
              className="li-stacked-column"
              aria-label={`${name}: ${spokenParts}`}
              aria-pressed={i === active}
              data-selected={i === active || undefined}
              {...column(i)}
              onClick={() => {
                setActive(i)
                onSelect?.(i)
              }}
            >
              {tip === i ? (
                <span className="li-stacked-tip" aria-hidden="true">
                  <span className="li-stacked-tip-title">{name}</span>
                  {parts.map((s, k) => (
                    <span key={s.name} className="li-stacked-tip-row" data-color={s.color}>
                      <span>
                        <span className="li-stacked-tip-dot" />
                        {s.name}
                      </span>
                      <span>
                        {formatValue(d.values[k] ?? 0)}
                        {d.changes?.[k] !== undefined ? (
                          <span className="li-stacked-tip-change" data-tone={d.changes[k]! > 0 ? 'positive' : d.changes[k]! < 0 ? 'negative' : 'neutral'}>
                            {signed(d.changes[k]!)}
                          </span>
                        ) : null}
                      </span>
                    </span>
                  ))}
                </span>
              ) : null}
              <span className="li-stacked-plot">
                {[...parts].reverse().map((s, rk) => {
                  const k = parts.length - 1 - rk
                  const v = d.values[k] ?? 0
                  return v > 0 ? <span key={s.name} className="li-stacked-part" data-color={s.color} style={{ height: `${(v / max) * 100}%` }} /> : null
                })}
              </span>
              <span className="li-stacked-label" aria-hidden="true">
                {d.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
