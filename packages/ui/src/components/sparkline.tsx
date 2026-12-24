import type { SVGAttributes } from 'react'
import { cx } from '../cx.js'
import type { SeriesColor } from './legend-list.js'

export interface SparklineProps extends Omit<SVGAttributes<SVGSVGElement>, 'values'> {
  /** Say the trend in words: "Up from 12 to 31 over 8 weeks". */
  label: string
  values: number[]
  /** @default 'blue' */
  color?: SeriesColor
  /** @default 96 */
  width?: number
  /** @default 28 */
  height?: number
}

/** A tiny line that shows the shape of a trend beside a number. */
export function Sparkline({ label, values, color = 'blue', width = 96, height = 28, className, ...props }: SparklineProps) {
  const low = Math.min(...values)
  const range = Math.max(...values) - low || 1
  const points = values.map((value, index) => [3 + (index / Math.max(1, values.length - 1)) * (width - 6), height - 3 - ((value - low) / range) * (height - 6)] as const)
  const end = points[points.length - 1]
  return <svg role="img" aria-label={label} width={width} height={height} viewBox={`0 0 ${width} ${height}`} data-color={color} className={cx('li-sparkline', className)} {...props}><polyline points={points.map((point) => point.join()).join(' ')} />{end ? <circle cx={end[0]} cy={end[1]} r="2.5" /> : null}</svg>
}
