import type { HTMLAttributes } from 'react'
import { cx } from '../cx.js'
import type { SeriesColor } from './legend-list.js'

export interface HexMosaicItem {
  /** Series name, used in the text summary. */
  name: string
  /** The series value. */
  value: number
  /** Series colour. Never red or green. */
  color: SeriesColor
}

export interface HexMosaicProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Five series at most, largest first. */
  items: HexMosaicItem[]
  /** The whole the hexes represent. Defaults to the sum of the items; a larger total leaves empty hexes. */
  total?: number
  /**
   * Number of hexes. Each is a fixed slice of the total.
   * @default 60
   */
  cells?: number
  /**
   * Hexes per row.
   * @default 12
   */
  columns?: number
  /** Overrides the generated text summary. */
  summary?: string
}

/** Share of a total as hexagons coloured by series. Pair it with LegendList for names and values. */
export function HexMosaic({ items, total, cells = 60, columns = 12, summary, className, ...props }: HexMosaicProps) {
  const sum = items.reduce((a, b) => a + b.value, 0)
  const whole = Math.max(total ?? sum, sum) || 1
  const sorted = [...items].sort((a, b) => b.value - a.value)
  const fills: (SeriesColor | null)[] = []
  for (const item of sorted) {
    const n = Math.round((item.value / whole) * cells)
    for (let i = 0; i < n && fills.length < cells; i++) fills.push(item.color)
  }
  while (fills.length < cells) fills.push(null)
  const rows: (SeriesColor | null)[][] = []
  for (let i = 0; i < cells; i += columns) rows.push(fills.slice(i, i + columns))
  const text = summary ?? sorted.map((item) => `${item.name} ${Math.round((item.value / whole) * 100)}%`).join(', ')
  return (
    <div role="img" aria-label={text} className={cx('li-hex-mosaic', className)} {...props}>
      {rows.map((row, r) => (
        <div key={r} className="li-hex-row">
          {row.map((color, c) => (
            <span key={c} className="li-hex" data-color={color ?? undefined} />
          ))}
        </div>
      ))}
    </div>
  )
}
