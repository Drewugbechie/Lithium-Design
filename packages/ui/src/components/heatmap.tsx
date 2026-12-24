import { defaultFormat } from '../format.js'
import { cx } from '../cx.js'

export interface HeatmapProps {
  /** Names the table: "Messages by hour". */
  label: string
  /** Column names. */
  columns: string[]
  rows: { label: string; values: number[] }[]
  formatValue?: (value: number) => string
  /**
   * Prints the numbers in the cells.
   * @default false
   */
  showValues?: boolean
  className?: string
}

/** A grid where a stronger colour means more. Shows when or where things cluster. It is a real table, so every number can be read. */
export function Heatmap({ label, columns, rows, formatValue = defaultFormat, showValues = false, className }: HeatmapProps) {
  const max = Math.max(1, ...rows.flatMap((row) => row.values))
  return (
    <div className={cx('li-heatmap', className)} tabIndex={0} role="region" aria-label={label}>
      <table>
        <caption className="li-visually-hidden">{label}</caption>
        <thead><tr><td />{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>{rows.map((row) => <tr key={row.label}><th scope="row">{row.label}</th>{row.values.map((value, index) => <td key={index} title={`${row.label}, ${columns[index]}: ${formatValue(value)}`}><span data-level={value ? Math.ceil((value / max) * 4) : 0}><span className={showValues ? undefined : 'li-visually-hidden'}>{formatValue(value)}</span></span></td>)}</tr>)}</tbody>
      </table>
      <p className="li-row li-note" aria-hidden="true">Less{[0, 1, 2, 3, 4].map((level) => <i key={level} data-level={level} />)}More</p>
    </div>
  )
}
