'use client'

import { useState, type HTMLAttributes } from 'react'
import { cx } from '../cx.js'
import type { SeriesColor } from './legend-list.js'

export interface RingChartRing {
  /** What the ring measures: "Budget used". */
  label: string
  /** Percent, 0 to 100. */
  value: number
  /** Series colour. */
  color: SeriesColor
  /** Extra detail for the tooltip: "$3,600 of $5,000". */
  detail?: string
}

export interface RingChartProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** One or two rings, outer first. Extra rings are not drawn. */
  rings: RingChartRing[]
  /**
   * Diameter in px.
   * @default 160
   */
  size?: number
}

const STROKE = 14

/** One or two concentric progress rings, starting at 12 o'clock, with the values as text beside them. */
export function RingChart({ rings, size = 160, className, ...props }: RingChartProps) {
  const [tip, setTip] = useState(false)
  const shown = rings.slice(0, 2)
  const c = size / 2
  const details = shown.filter((r) => r.detail)
  return (
    <div className={cx('li-ring-chart', className)} {...props}>
      <div
        className="li-ring-dial"
        tabIndex={details.length ? 0 : undefined}
        aria-label={details.length ? details.map((r) => `${r.label}, ${r.detail}`).join('; ') : undefined}
        role={details.length ? 'img' : undefined}
        onMouseEnter={() => setTip(true)}
        onMouseLeave={() => setTip(false)}
        onFocus={() => setTip(true)}
        onBlur={() => setTip(false)}
        onKeyDown={(e) => e.key === 'Escape' && setTip(false)}
      >
        <svg width={size} height={size} aria-hidden="true" focusable="false">
          {shown.map((ring, i) => {
            const r = c - STROKE / 2 - i * (STROKE + 6)
            const circ = 2 * Math.PI * r
            const v = Math.min(100, Math.max(0, ring.value))
            return (
              <g key={ring.label} data-color={ring.color}>
                <circle className="li-ring-track" cx={c} cy={c} r={r} />
                {v > 0 ? <circle className="li-ring-value" cx={c} cy={c} r={r} strokeDasharray={`${(circ * v) / 100} ${circ}`} transform={`rotate(-90 ${c} ${c})`} /> : null}
              </g>
            )
          })}
        </svg>
        {tip && details.length ? (
          <span className="li-chart-tip li-ring-tip" aria-hidden="true">
            {details.map((r) => (
              <span key={r.label}>
                {r.label} · {r.detail}
              </span>
            ))}
          </span>
        ) : null}
      </div>
      <ul className="li-ring-legend">
        {shown.map((ring) => (
          <li key={ring.label} data-color={ring.color}>
            <span className="li-ring-dot" aria-hidden="true" />
            <span className="li-ring-label">{ring.label}</span>
            <span className="li-ring-number">{Math.round(ring.value)}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
