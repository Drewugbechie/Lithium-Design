'use client'

import type { ReactNode } from 'react'
import { cx } from '../cx.js'
import { ChevronRightIcon, HomeIcon } from '../icons.js'
import { Menu, MenuItem } from './menu.js'

export interface BreadcrumbItem {
  label: string
  /** Leave out on the last item: the current page is not a link. */
  href?: string
}

export interface BreadcrumbsProps {
  /** Levels from the top down to the current page. */
  items: BreadcrumbItem[]
  /** Link for the home icon at the start. Leave out to hide it. */
  homeHref?: string
  /**
   * Above this many items, middle levels collapse into a menu.
   * @default 4
   */
  maxItems?: number
  /** Called when a hidden level is picked from the menu. Defaults to following its href. */
  onNavigate?: (href: string) => void
  /**
   * Names the landmark. Change it when a page has more than one.
   * @default 'Breadcrumb'
   */
  label?: string
  className?: string
}

const Sep = () => <span className="li-breadcrumbs-sep" aria-hidden="true"><ChevronRightIcon size={14} /></span>

/** Shows where a page sits. Middle levels collapse into a menu on long paths; the current page is not a link. */
export function Breadcrumbs({ items, homeHref, maxItems = 4, onNavigate, label = 'Breadcrumb', className }: BreadcrumbsProps) {
  const collapse = items.length > maxItems
  const hidden = collapse ? items.slice(1, -1) : []
  const shown = collapse ? [items[0]!, items[items.length - 1]!] : items
  const go = onNavigate ?? ((href: string) => window.location.assign(href))
  const nodes: ReactNode[] = []
  if (homeHref) nodes.push(<li key="home"><a href={homeHref} className="li-breadcrumbs-home" aria-label="Home"><HomeIcon /></a></li>)
  shown.forEach((item, index) => {
    const last = index === shown.length - 1
    nodes.push(
      <li key={item.label}>
        {nodes.length ? <Sep /> : null}
        {last ? <span aria-current="page">{item.label}</span> : <a href={item.href}>{item.label}</a>}
      </li>,
    )
    if (collapse && index === 0) {
      nodes.push(
        <li key="hidden">
          <Sep />
          <Menu label={`Show ${hidden.length} hidden levels`} trigger={<span aria-hidden="true">…</span>} align="start" triggerClassName="li-breadcrumbs-more">
            {hidden.map((level) => <MenuItem key={level.label} onSelect={() => level.href && go(level.href)}>{level.label}</MenuItem>)}
          </Menu>
        </li>,
      )
    }
  })
  return (
    <nav aria-label={label} className={cx('li-breadcrumbs', className)}>
      <ol>{nodes}</ol>
    </nav>
  )
}
