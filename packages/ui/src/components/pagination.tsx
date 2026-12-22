'use client'

import { useId } from 'react'
import { cx } from '../cx.js'
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from '../icons.js'

export interface PaginationProps {
  /** Current page, starting at 1. */
  page: number
  /** Total number of records. */
  total: number
  /**
   * Records per page.
   * @default 10
   */
  pageSize?: number
  onPageChange: (page: number) => void
  /** Choices for rows per page. Leave out to hide the select. */
  pageSizeOptions?: number[]
  onPageSizeChange?: (size: number) => void
  /**
   * Shows "Page N of M" instead of page buttons, for narrow panels.
   * @default false
   */
  compact?: boolean
  /**
   * Names the landmark. Change it when a page has more than one.
   * @default 'Pagination'
   */
  label?: string
  className?: string
}

/** Pages a list: Showing N to M of total, page buttons with the current one in ink, and rows per page. Prev and Next keep a fixed width. */
export function Pagination({ page, total, pageSize = 10, onPageChange, pageSizeOptions, onPageSizeChange, compact = false, label = 'Pagination', className }: PaginationProps) {
  const id = useId()
  const pages = Math.max(1, Math.ceil(total / pageSize))
  const first = total === 0 ? 0 : (page - 1) * pageSize + 1
  const last = Math.min(total, page * pageSize)
  const list: Array<number | 'gap'> = []
  for (let n = 1; n <= pages; n++) {
    if (n === 1 || n === pages || Math.abs(n - page) <= 1 || (page <= 3 && n <= 3) || (page >= pages - 2 && n >= pages - 2)) list.push(n)
    else if (list[list.length - 1] !== 'gap') list.push('gap')
  }
  return (
    <nav aria-label={label} className={cx('li-pagination', className)}>
      <span className="li-pagination-count" role="status">Showing {first.toLocaleString('en-US')} to {last.toLocaleString('en-US')} of {total.toLocaleString('en-US')}</span>
      <div className="li-pagination-pages">
        <button type="button" className="li-pagination-step" disabled={page <= 1} onClick={() => onPageChange(page - 1)}><ChevronLeftIcon size={14} />Prev</button>
        {/* Without `compact` this shows only where the numbers have no room */}
        <span className="li-pagination-of" data-auto={compact ? undefined : ''}>Page {page} of {pages}</span>
        {compact ? null : list.map((n, index) => (n === 'gap'
          ? <span key={`gap-${index}`} className="li-pagination-gap" aria-hidden="true">…</span>
          : (
            <button key={n} type="button" className="li-pagination-page" aria-label={`Page ${n}`} aria-current={n === page ? 'page' : undefined} onClick={() => n !== page && onPageChange(n)}>
              {n}
            </button>
          )))}
        <button type="button" className="li-pagination-step" disabled={page >= pages} onClick={() => onPageChange(page + 1)}>Next<ChevronRightIcon size={14} /></button>
      </div>
      {pageSizeOptions?.length ? (
        <label className="li-pagination-size" htmlFor={`${id}-size`}>
          Rows
          <span className="li-pagination-select">
            <select id={`${id}-size`} value={pageSize} onChange={(event) => onPageSizeChange?.(Number(event.target.value))}>
              {pageSizeOptions.map((size) => <option key={size} value={size}>{size}</option>)}
            </select>
            <ChevronDownIcon size={14} />
          </span>
        </label>
      ) : null}
    </nav>
  )
}
