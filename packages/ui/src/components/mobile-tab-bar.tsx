import type { ReactNode } from 'react'
import { cx } from '../cx.js'
import { ChevronLeftIcon } from '../icons.js'

export interface MobileTab {
  label: string
  href: string
  icon: ReactNode
  /** A count shown on the icon, such as unread alerts. */
  badge?: number
}

export interface MobileTabBarProps {
  /** Four or five tabs. Labels always show. */
  items: MobileTab[]
  /** The href of the current section. */
  current: string
  /**
   * Names the nav landmark.
   * @default 'Main'
   */
  label?: string
  className?: string
}

/** The bottom tab bar on phones: four or five sections, icons over labels, 64 px tall. */
export function MobileTabBar({ items, current, label = 'Main', className }: MobileTabBarProps) {
  return (
    <nav aria-label={label} className={cx('li-tab-bar', className)} style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
      {items.map((item) => (
        <a key={item.href} href={item.href} className="li-tab-bar-item" aria-current={item.href === current ? 'page' : undefined}>
          <span className="li-tab-bar-icon">
            {item.icon}
            {item.badge ? <span className="li-tab-bar-badge" aria-hidden="true">{item.badge > 99 ? '99+' : item.badge}</span> : null}
          </span>
          {item.label}
          {item.badge ? <span className="li-visually-hidden">, {item.badge} new</span> : null}
        </a>
      ))}
    </nav>
  )
}

export interface MobileTopBarProps {
  title: ReactNode
  /** Where Back goes. Leave out on top-level pages. */
  backHref?: string
  /** One icon button for the page's main action. */
  action?: ReactNode
  className?: string
}

/** The top bar on phones: back, page title and one action. */
export function MobileTopBar({ title, backHref, action, className }: MobileTopBarProps) {
  return (
    <header className={cx('li-top-bar', className)}>
      {backHref ? <a href={backHref} className="li-top-bar-back" aria-label="Back"><ChevronLeftIcon size={20} /></a> : <span className="li-top-bar-spacer" />}
      <h1 className="li-top-bar-title">{title}</h1>
      {action ?? <span className="li-top-bar-spacer" />}
    </header>
  )
}
