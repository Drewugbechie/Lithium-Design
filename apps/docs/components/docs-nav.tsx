'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useId, useState } from 'react'
import type { NavGroup } from '../lib/registry'
import { Sidebar } from './sidebar'

/**
 * The docs navigation, rendered once. Wide screens show it as a column; narrow screens fold it behind a
 * Browse docs button, which closes again when a page is picked.
 */
export function DocsNav({ groups }: { groups: NavGroup[] }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const id = useId()

  useEffect(() => setOpen(false), [pathname])

  // The dev server compiles a page on its first visit. All component pages share one, so compile it before the first click
  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return
    const timer = window.setTimeout(() => void fetch('/docs/components/button').catch(() => {}), 500)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="docs-nav" data-open={open || undefined}>
      <button type="button" className="docs-nav-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        Browse docs
      </button>
      <div id={id} className="docs-nav-panel">
        <Sidebar groups={groups} />
      </div>
    </div>
  )
}
