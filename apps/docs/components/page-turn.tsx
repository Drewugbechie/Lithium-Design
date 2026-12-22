'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { NavGroup } from '../lib/registry'

/** Links to the pages before and after this one, in sidebar order. */
export function PageTurn({ groups }: { groups: NavGroup[] }) {
  const pathname = usePathname()
  const pages = groups.flatMap((group) => group.items)
  const index = pages.findIndex((page) => page.href === pathname)
  if (index < 0) return null
  const previous = pages[index - 1]
  const next = pages[index + 1]
  return (
    <nav className="page-turn" aria-label="Previous and next page">
      {previous ? <Link href={previous.href} rel="prev"><span>Previous</span>{previous.label}</Link> : null}
      {next ? <Link href={next.href} rel="next"><span>Next</span>{next.label}</Link> : null}
    </nav>
  )
}
