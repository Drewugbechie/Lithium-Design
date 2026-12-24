import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'
import { ChevronRightIcon } from '../icons.js'

export interface ListProps extends HTMLAttributes<HTMLUListElement> {
  /** `ListItem` children. */
  children: ReactNode
  /**
   * `inset` puts the rows in a bordered card.
   * @default 'inset'
   */
  variant?: 'inset' | 'plain'
}

/** Rows of things, each with a title, a line of detail and something at either end. */
export function List({ variant = 'inset', className, ...props }: ListProps) {
  return <ul className={cx('li-plain-list li-list', className)} data-variant={variant} {...props} />
}

export interface ListItemProps {
  title: ReactNode
  detail?: ReactNode
  /** An `Avatar`, icon or thumbnail. */
  leading?: ReactNode
  /** A value, chip or control. */
  trailing?: ReactNode
  /** Makes the whole row a link, with a chevron. */
  href?: string
  /** Makes the whole row a button. */
  onSelect?: () => void
  selected?: boolean
}

/** One row in a `List`. */
export function ListItem({ title, detail, leading, trailing, href, onSelect, selected }: ListItemProps) {
  const body = (
    <>
      {leading ? <span className="li-list-leading">{leading}</span> : null}
      <span className="li-stack-xs li-grow"><span className="li-list-title">{title}</span>{detail ? <span className="li-note">{detail}</span> : null}</span>
      {trailing ? <span className="li-list-trailing">{trailing}</span> : null}
      {href || onSelect ? <ChevronRightIcon size={14} className="li-list-chevron" /> : null}
    </>
  )
  return <li data-selected={selected || undefined}>{href ? <a className="li-list-row" href={href} aria-current={selected || undefined}>{body}</a> : onSelect ? <button type="button" className="li-list-row" aria-pressed={selected} onClick={onSelect}>{body}</button> : <div className="li-list-row">{body}</div>}</li>
}
