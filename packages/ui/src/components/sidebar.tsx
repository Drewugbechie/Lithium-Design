'use client'

import { createContext, useContext, useId, useState, type HTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { ChevronDownIcon } from '../icons.js'

export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  /** Workspace switcher at the top. */
  header?: ReactNode
  /** User row at the bottom. */
  footer?: ReactNode
  /**
   * Shows icons only, 64 px wide. Use under 1024 px; on phones use MobileTabBar instead.
   * @default false
   */
  collapsed?: boolean
  /**
   * Names the nav landmark.
   * @default 'Main'
   */
  label?: string
  /** `SidebarSection`s, `SidebarItem`s, a search field or a setup card. */
  children: ReactNode
}

const SidebarContext = createContext({ collapsed: false })

/** The app's grey sidebar: workspace switcher, grouped sections and the user row. The current item lifts into white. */
export function Sidebar({ header, footer, collapsed = false, label = 'Main', className, children, ...props }: SidebarProps) {
  return (
    <SidebarContext.Provider value={{ collapsed }}>
      <nav aria-label={label} className={cx('li-sidebar', className)} data-collapsed={collapsed || undefined} {...props}>
        {header ? <div className="li-sidebar-header">{header}</div> : null}
        <div className="li-sidebar-body">{children}</div>
        {footer ? <div className="li-sidebar-footer">{footer}</div> : null}
      </nav>
    </SidebarContext.Provider>
  )
}

export interface SidebarSectionProps {
  /** Short header. Leave out for the first, untitled group. */
  title?: string
  /**
   * Lets people fold the section away.
   * @default true
   */
  collapsible?: boolean
  /** @default true */
  defaultOpen?: boolean
  children: ReactNode
}

/** A group of items under a short header. */
export function SidebarSection({ title, collapsible = true, defaultOpen = true, children }: SidebarSectionProps) {
  const id = useId()
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="li-sidebar-section">
      {title ? (
        collapsible ? (
          <button type="button" className="li-sidebar-section-title" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
            {title}
            <ChevronDownIcon size={14} />
          </button>
        ) : <div className="li-sidebar-section-title">{title}</div>
      ) : null}
      <ul id={id} hidden={!open}>{children}</ul>
    </div>
  )
}

export interface SidebarItemProps {
  href: string
  /** The section's name. Also the label when the sidebar is collapsed. */
  label: string
  icon: ReactNode
  /** Marks the current page. */
  current?: boolean
  /** A filled count for new things, such as unread messages. */
  badge?: number
  /** An outlined count for totals. */
  count?: number
}

/** One link in the sidebar. */
export function SidebarItem({ href, label, icon, current = false, badge, count }: SidebarItemProps) {
  const { collapsed } = useContext(SidebarContext)
  return (
    <li>
      <a href={href} className="li-sidebar-item" aria-current={current ? 'page' : undefined} title={collapsed ? label : undefined}>
        <span className="li-sidebar-item-icon">{icon}</span>
        <span className="li-sidebar-item-label">{label}</span>
        {badge ? <><span className="li-sidebar-badge" aria-hidden="true">{badge}</span><span className="li-visually-hidden">, {badge} new</span></> : null}
        {count !== undefined && !badge ? <span className="li-sidebar-count">{count}</span> : null}
      </a>
    </li>
  )
}
