import type { ReactNode } from 'react'
import { cx } from '../cx.js'

export interface FooterProps {
  brand: ReactNode
  /** One line about the product. */
  description?: string
  groups: { title: string; links: { label: string; href: string }[] }[]
  /** Copyright and small links. */
  legal?: ReactNode
  className?: string
}

/** The end of a page: brand, grouped links and legal lines. */
export function Footer({ brand, description, groups, legal, className }: FooterProps) {
  return (
    <footer className={cx('li-footer', className)}>
      <div className="li-footer-main">
        <div className="li-footer-brand">{brand}{description ? <p className="li-copy">{description}</p> : null}</div>
        {groups.map((group) => <nav key={group.title} aria-label={group.title}><p className="li-strong">{group.title}</p><ul className="li-plain-list">{group.links.map((link) => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul></nav>)}
      </div>
      {legal ? <div className="li-footer-legal">{legal}</div> : null}
    </footer>
  )
}
