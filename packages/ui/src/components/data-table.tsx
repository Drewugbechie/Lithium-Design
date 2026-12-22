'use client'

import { useId, useState, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { ArrowDownIcon, ArrowUpIcon, ChevronDownIcon, SortIcon } from '../icons.js'

export interface DataTableColumn<Row> {
  key: string
  /** Column heading. */
  header: ReactNode
  /** Cell content. Defaults to `row[key]`. */
  cell?: (row: Row) => ReactNode
  /**
   * Right-align numbers and money.
   * @default 'start'
   */
  align?: 'start' | 'end'
  /** Lets people sort by this column. */
  sortable?: boolean
  /** Fixed width, such as '8rem'. */
  width?: string
  /**
   * Where the column goes when the table stacks into cards on narrow screens.
   * `title` names the card, `summary` sits beside the title while the card is closed,
   * `detail` shows when the card is opened and `hidden` leaves the column out.
   * The first column defaults to `title`, the rest to `detail`.
   */
  stacked?: 'title' | 'summary' | 'detail' | 'hidden'
}

export type SortState = { key: string; direction: 'ascending' | 'descending' }

export interface DataTableProps<Row> {
  /** Names the table for screen readers, such as "Campaigns". Visually hidden. */
  caption: string
  columns: DataTableColumn<Row>[]
  rows: Row[]
  /** Returns a stable id for each row. */
  getRowId: (row: Row) => string
  /** Returns the row's name, used to label its checkbox and actions. */
  getRowLabel?: (row: Row) => string
  /** Current sort. Sorting the rows is up to you. */
  sort?: SortState
  onSortChange?: (sort: SortState) => void
  /** Selected row ids. Passing this turns on row selection. */
  selected?: string[]
  onSelectedChange?: (ids: string[]) => void
  /** Shown above the table while rows are selected, such as Pause and Export buttons. Receives the selected ids. */
  bulkActions?: (ids: string[]) => ReactNode
  /** Last column: a menu or icon button for each row. */
  rowActions?: (row: Row) => ReactNode
  /**
   * Shows skeleton rows in place of data.
   * @default false
   */
  loading?: boolean
  /** Shown in place of rows when `rows` is empty: say why and give one way out. */
  empty?: ReactNode
  /** Shown in place of rows when the data failed to load. Announced with role="alert". */
  error?: ReactNode
  /**
   * When rows turn into stacked cards. `auto` stacks when the table itself is narrower than 640 px.
   * @default 'auto'
   */
  stack?: 'auto' | 'always' | 'never'
  className?: string
}

/** Records in a tray: a tray header, white rows with hairline dividers, right-aligned numbers and labelled row actions. Uses real table semantics. */
export function DataTable<Row>({
  caption, columns, rows, getRowId, getRowLabel, sort, onSortChange, selected, onSelectedChange, bulkActions,
  rowActions, loading = false, empty, error, stack = 'auto', className,
}: DataTableProps<Row>) {
  const id = useId()
  const [openRows, setOpenRows] = useState<string[] | null>(null)
  const selectable = selected !== undefined
  const ids = rows.map(getRowId)
  const allSelected = selectable && ids.length > 0 && ids.every((rowId) => selected.includes(rowId))
  const someSelected = selectable && !allSelected && ids.some((rowId) => selected.includes(rowId))
  const span = columns.length + (selectable ? 1 : 0) + (rowActions ? 1 : 0)

  const toggleRow = (rowId: string) => {
    if (!selected) return
    onSelectedChange?.(selected.includes(rowId) ? selected.filter((x) => x !== rowId) : [...selected, rowId])
  }
  const toggleAll = () => onSelectedChange?.(allSelected ? [] : ids)

  let body: ReactNode
  if (error) {
    body = <tr><td colSpan={span} className="li-table-message"><div role="alert">{error}</div></td></tr>
  } else if (loading) {
    body = [0, 1, 2].map((index) => (
      <tr key={index} aria-hidden="true" className="li-table-row">
        {selectable ? <td className="li-table-select"><span className="li-skeleton li-table-skeleton-box" /></td> : null}
        {columns.map((column) => (
          <td key={column.key} data-align={column.align}><span className="li-skeleton" style={{ width: column.align === 'end' ? '4rem' : '7rem' }} /></td>
        ))}
        {rowActions ? <td /> : null}
      </tr>
    ))
  } else if (rows.length === 0) {
    body = <tr><td colSpan={span} className="li-table-message">{empty ?? 'Nothing here yet'}</td></tr>
  } else {
    body = rows.map((row) => {
      const rowId = getRowId(row)
      const isSelected = selectable && selected.includes(rowId)
      const name = getRowLabel?.(row) ?? rowId
      return (
        <tr key={rowId} className="li-table-row" aria-selected={selectable ? isSelected : undefined}>
          {selectable ? (
            <td className="li-table-select">
              <input type="checkbox" className="li-checkbox" aria-label={`Select ${name}`} checked={isSelected} onChange={() => toggleRow(rowId)} />
            </td>
          ) : null}
          {columns.map((column) => (
            <td key={column.key} data-align={column.align}>
              {column.cell ? column.cell(row) : String((row as Record<string, unknown>)[column.key] ?? '')}
            </td>
          ))}
          {rowActions ? <td className="li-table-actions">{rowActions(row)}</td> : null}
        </tr>
      )
    })
  }

  const render = (row: Row, column: DataTableColumn<Row>) => (column.cell ? column.cell(row) : String((row as Record<string, unknown>)[column.key] ?? ''))
  const role = (column: DataTableColumn<Row>, index: number) => column.stacked ?? (index === 0 ? 'title' : 'detail')
  const titleColumn = columns.find((column, index) => role(column, index) === 'title') ?? columns[0]
  const summaryColumns = columns.filter((column, index) => role(column, index) === 'summary')
  const detailColumns = columns.filter((column, index) => role(column, index) === 'detail')
  // The first card starts open, as the accordion guidance says, until someone opens or closes one
  const open = openRows ?? (ids[0] ? [ids[0]] : [])
  const toggleOpen = (rowId: string) => setOpenRows(open.includes(rowId) ? open.filter((x) => x !== rowId) : [...open, rowId])

  let cards: ReactNode
  if (error) {
    cards = <li className="li-stack-message"><div role="alert">{error}</div></li>
  } else if (loading) {
    cards = [0, 1, 2].map((index) => (
      <li key={index} aria-hidden="true" className="li-stack-item">
        <div className="li-stack-head"><span className="li-skeleton" style={{ width: '9rem' }} /></div>
      </li>
    ))
  } else if (rows.length === 0) {
    cards = <li className="li-stack-message">{empty ?? 'Nothing here yet'}</li>
  } else {
    cards = rows.map((row) => {
      const rowId = getRowId(row)
      const isSelected = selectable && selected.includes(rowId)
      const isOpen = open.includes(rowId)
      const name = getRowLabel?.(row) ?? rowId
      const panelId = `${id}-card-${rowId}`
      return (
        <li key={rowId} className="li-stack-item" data-selected={isSelected || undefined} data-open={isOpen || undefined}>
          <div className="li-stack-head">
            {selectable ? <input type="checkbox" className="li-checkbox" aria-label={`Select ${name}`} checked={isSelected} onChange={() => toggleRow(rowId)} /> : null}
            <button type="button" className="li-stack-toggle" aria-expanded={isOpen} aria-controls={panelId} onClick={() => toggleOpen(rowId)}>
              <span className="li-stack-title">{titleColumn ? render(row, titleColumn) : name}</span>
              {summaryColumns.map((column) => <span key={column.key} className="li-stack-summary">{render(row, column)}</span>)}
              <ChevronDownIcon size={16} className="li-stack-chevron" />
            </button>
          </div>
          <div id={panelId} className="li-stack-body" hidden={!isOpen}>
            {detailColumns.length ? (
              <dl className="li-stack-details">
                {detailColumns.map((column) => (
                  <div key={column.key} className="li-stack-detail">
                    <dt>{column.header}</dt>
                    <dd>{render(row, column)}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {rowActions ? <div className="li-stack-actions">{rowActions(row)}</div> : null}
          </div>
        </li>
      )
    })
  }

  return (
    <div className={cx('li-table-wrap', className)} data-stack={stack}>
      {selectable && selected.length > 0 && bulkActions ? (
        <div className="li-table-bulk" role="region" aria-label="Bulk actions">
          <span role="status">{selected.length} selected</span>
          <div className="li-table-bulk-actions">{bulkActions(selected)}</div>
        </div>
      ) : null}
      <div className="li-table-scroll">
        <table className="li-table" aria-busy={loading || undefined}>
          <caption className="li-visually-hidden">{caption}</caption>
          <thead>
            <tr>
              {selectable ? (
                <th scope="col" className="li-table-select">
                  <input
                    type="checkbox"
                    className="li-checkbox"
                    aria-label="Select all rows"
                    checked={allSelected}
                    ref={(node) => { if (node) node.indeterminate = someSelected }}
                    onChange={toggleAll}
                    disabled={loading || rows.length === 0}
                  />
                </th>
              ) : null}
              {columns.map((column) => {
                const active = sort?.key === column.key
                const direction = active ? sort.direction : undefined
                return (
                  <th key={column.key} scope="col" data-align={column.align} aria-sort={direction ?? (column.sortable ? 'none' : undefined)} style={column.width ? { width: column.width } : undefined}>
                    {column.sortable && onSortChange ? (
                      <button
                        type="button"
                        className="li-table-sort"
                        data-active={active || undefined}
                        onClick={() => onSortChange({ key: column.key, direction: active && direction === 'descending' ? 'ascending' : 'descending' })}
                      >
                        {column.header}
                        {direction === 'ascending' ? <ArrowUpIcon size={12} /> : direction === 'descending' ? <ArrowDownIcon size={12} /> : <SortIcon size={12} />}
                      </button>
                    ) : column.header}
                  </th>
                )
              })}
              {rowActions ? <th scope="col"><span className="li-visually-hidden">Actions</span></th> : null}
            </tr>
          </thead>
          <tbody id={`${id}-body`}>{body}</tbody>
        </table>
      </div>
      {stack !== 'never' ? (
        <div className="li-stack">
          {selectable && rows.length > 0 && !loading && !error ? (
            <label className="li-stack-all">
              <input
                type="checkbox"
                className="li-checkbox"
                checked={allSelected}
                ref={(node) => { if (node) node.indeterminate = someSelected }}
                onChange={toggleAll}
              />
              Select all
            </label>
          ) : null}
          <ul className="li-stack-list" aria-label={caption} aria-busy={loading || undefined}>{cards}</ul>
        </div>
      ) : null}
      {loading ? <span role="status" className="li-visually-hidden">Loading {caption.toLowerCase()}</span> : null}
    </div>
  )
}
