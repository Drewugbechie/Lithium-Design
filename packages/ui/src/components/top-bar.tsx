'use client'

import { useId, useState, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { CloseIcon, ListIcon } from '../icons.js'
import { IconButton } from './icon-button.js'

export interface TopBarProps {
  /** Logo and product name. */
  brand: ReactNode
  links: { label: string; href: string; current?: boolean }[]
  /** Buttons at the end, such as Sign in. */
  actions?: ReactNode
  /** @default 'Main' */
  label?: string
  className?: string
}

/** The bar across the top of a site: brand, main links and actions. On a phone the links fold behind a menu button. */
export function TopBar({ brand, links, actions, label = 'Main', className }: TopBarProps) {
  const id = useId()
  const [open, setOpen] = useState(false)
  return (
    <header className={cx('li-site-bar', className)} data-open={open || undefined} onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false) }}>
      <div className="li-site-bar-brand">{brand}</div>
      <nav id={id} aria-label={label}><ul className="li-plain-list">{links.map((link) => <li key={link.href}><a href={link.href} aria-current={link.current ? 'page' : undefined}>{link.label}</a></li>)}</ul></nav>
      <div className="li-row li-end">{actions}<IconButton className="li-site-bar-toggle" variant="ghost" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls={id} icon={open ? <CloseIcon size={18} /> : <ListIcon size={18} />} onClick={() => setOpen(!open)} /></div>
    </header>
  )
}
