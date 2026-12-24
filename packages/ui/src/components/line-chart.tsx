'use client'

import { useState } from 'react'
import { defaultFormat } from '../format.js'
import { cx } from '../cx.js'
import type { SeriesColor } from './legend-list.js'

export interface LineSeries {
  name: string
  color: SeriesColor
  values: number[]
}

export interface LineChartProps {
  /** Accessible name: "Sessions per week". */
  label: string
  /** One per point: "Mon", "Aug". */
  labels: string[]
  /** One to four lines. */
  series: LineSeries[]
  /** Fills under the lines. Use it with one series. */
  area?: boolean
  formatValue?: (value: number) => string
  /** @default 180 */
  height?: number
  className?: string
}

/** Change over time as one or more lines. Arrow keys read it point by point, and a table of the numbers is there for screen readers. */
export function LineChart({ label, labels, series, area = false, formatValue = defaultFormat, height = 180, className }: LineChartProps) {
  const [at, setAt] = useState<number | null>(null)
  const last = Math.max(1, labels.length - 1)
  const top = Math.max(1, ...series.flatMap((line) => line.values)) * 1.1
  const x = (index: number) => (index / last) * 100
  const y = (value: number) => 100 - (value / top) * 100
  const path = (values: number[]) => values.map((value, index) => `${index ? 'L' : 'M'}${x(index)} ${y(value)}`).join('')
  const move = (index: number) => setAt(Math.min(last, Math.max(0, index)))
  const read = (index: number) => `${labels[index]}: ${series.map((line) => `${line.name} ${formatValue(line.values[index] ?? 0)}`).join(', ')}`
  return (
    <figure className={cx('li-line-chart', className)}>
      {series.length > 1 ? <figcaption className="li-line-legend">{series.map((line) => <span key={line.name}><i data-color={line.color} />{line.name}</span>)}</figcaption> : null}
      <div
        className="li-line-plot"
        style={{ height }}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={at ?? last}
        aria-valuetext={read(at ?? last)}
        onKeyDown={(event) => {
          const now = at ?? last
          const next = event.key === 'ArrowLeft' ? now - 1 : event.key === 'ArrowRight' ? now + 1 : event.key === 'Home' ? 0 : event.key === 'End' ? last : null
          if (event.key === 'Escape') setAt(null)
          if (next !== null) { event.preventDefault(); move(next) }
        }}
        onPointerMove={(event) => { const box = event.currentTarget.getBoundingClientRect(); move(Math.round(((event.clientX - box.left) / box.width) * last)) }}
        onPointerLeave={() => setAt(null)}
        onFocus={() => setAt((now) => now ?? last)}
        onBlur={() => setAt(null)}
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {[25, 50, 75, 100].map((line) => <line key={line} x1="0" x2="100" y1={line} y2={line} className="li-line-grid" />)}
          {series.map((line) => <g key={line.name} data-color={line.color}>{area ? <path className="li-line-area" d={`${path(line.values)}L100 100L0 100Z`} /> : null}<path className="li-line-path" d={path(line.values)} /></g>)}
        </svg>
        {at === null ? null : (
          <span aria-hidden="true">
            <i className="li-line-cursor" style={{ left: `${x(at)}%` }} />
            {series.map((line) => <i key={line.name} className="li-line-dot" data-color={line.color} style={{ left: `${x(at)}%`, top: `${y(line.values[at] ?? 0)}%` }} />)}
            <span className="li-line-tip" style={{ left: `${x(at)}%`, translate: `${-x(at)}% 0` }}><span>{labels[at]}</span>{series.map((line) => <span key={line.name}><i data-color={line.color} />{formatValue(line.values[at] ?? 0)}</span>)}</span>
          </span>
        )}
      </div>
      <div className="li-line-labels" aria-hidden="true">{labels.map((text, index) => <span key={index}>{text}</span>)}</div>
    </figure>
  )
}
