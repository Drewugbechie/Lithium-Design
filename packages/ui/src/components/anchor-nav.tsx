'use client'

import { useEffect, useState } from 'react'
import { cx } from '../cx.js'

export interface AnchorNavProps {
  /** @default 'On this page' */
  label?: string
  /** Sections on this page, by element id. */
  items: { id: string; label: string; level?: 1 | 2 }[]
  /** Id of the section in view. Followed automatically when left out. */
  value?: string
  className?: string
}

/** Links to the sections of a long page, marking the one being read. */
export function AnchorNav({ label = 'On this page', items, value, className }: AnchorNavProps) {
  const [seen, setSeen] = useState(items[0]?.id)
  const ids = items.map((item) => item.id).join()
  useEffect(() => {
    if (value !== undefined || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver((entries) => {
      const hit = entries.find((entry) => entry.isIntersecting)
      if (hit) setSeen(hit.target.id)
    }, { rootMargin: '-10% 0px -70% 0px' })
    for (const id of ids.split(',')) { const section = document.getElementById(id); if (section) observer.observe(section) }
    return () => observer.disconnect()
  }, [ids, value])
  const current = value ?? seen
  return <nav aria-label={label} className={cx('li-anchor-nav', className)}><p className="li-note">{label}</p><ul className="li-plain-list">{items.map((item) => <li key={item.id} data-level={item.level ?? 1}><a href={`#${item.id}`} aria-current={item.id === current ? 'location' : undefined}>{item.label}</a></li>)}</ul></nav>
}
