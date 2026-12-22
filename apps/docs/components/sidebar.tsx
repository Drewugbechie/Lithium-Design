'use client'

import Link, { useLinkStatus } from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { NavGroup } from '../lib/registry'

/** The row's label. Until the page arrives it marks the row as the one being opened, so a click always answers at once. */
function LinkLabel({ children }: { children: string }) {
  const { pending } = useLinkStatus()
  return <span data-pending={pending || undefined}>{children}</span>
}

export function Sidebar({ groups }: { groups: NavGroup[] }) {
  const pathname = usePathname()
  const router = useRouter()
  const [query, setQuery] = useState('')
  const navRef = useRef<HTMLElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  // Bring the current page's row into view, which matters after a search, a shared link or Next at the page's end
  useEffect(() => {
    const row = navRef.current?.querySelector<HTMLElement>('[aria-current="page"]')
    const scroller = navRef.current?.closest<HTMLElement>('.docs-aside')
    if (!row || !scroller || scroller.scrollHeight <= scroller.clientHeight) return
    const box = scroller.getBoundingClientRect()
    const at = row.getBoundingClientRect()
    if (at.top < box.top + 48 || at.bottom > box.bottom - 48) scroller.scrollTop += at.top - box.top - box.height / 3
  }, [pathname])

  // "/" jumps to search from anywhere but a field
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable="true"]')) return
      if (!searchRef.current?.offsetParent) return
      event.preventDefault()
      searchRef.current.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const filtered = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
    if (terms.length === 0) return groups
    return groups
      .map((group) => ({ ...group, items: group.items.filter((item) => terms.every((term) => `${item.label} ${item.keywords ?? ''} ${group.title}`.toLowerCase().includes(term))) }))
      .filter((group) => group.items.length > 0)
  }, [groups, query])

  return (
    <nav ref={navRef} aria-label="Documentation" className="sidebar">
      <label className="sidebar-search">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
        <span className="li-visually-hidden">Find a page</span>
        <input
          ref={searchRef}
          type="search"
          placeholder="Find a page"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            const first = filtered[0]?.items[0]
            if (event.key === 'Enter' && query.trim() && first) {
              event.preventDefault()
              setQuery('')
              router.push(first.href)
            } else if (event.key === 'Escape' && !query) event.currentTarget.blur()
          }}
        />
        <kbd aria-hidden="true">/</kbd>
      </label>
      {filtered.length === 0 ? <p className="sidebar-empty">No pages match “{query}”.</p> : null}
      {filtered.map((group) => (
        <div className="sidebar-group" key={group.title}>
          <p className="sidebar-heading">{group.title}</p>
          <ul>
            {group.items.map((item) => {
              const active = pathname === item.href
              return (
                <li key={item.href}>
                  <Link href={item.href} className="sidebar-link" aria-current={active ? 'page' : undefined}>
                    <LinkLabel>{item.label}</LinkLabel>
                    {item.planned ? <span className="sidebar-tag">Planned</span> : null}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
