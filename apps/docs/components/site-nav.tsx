'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/docs', label: 'Docs' },
  { href: '/docs/components', label: 'Components' },
  { href: '/docs/foundations/colour', label: 'Foundations' },
  { href: '/docs/ai-agents', label: 'For agents' },
]

/** The header link whose section holds this page. Anything in the docs that has no link of its own belongs to Docs. */
function sectionOf(pathname: string) {
  if (pathname.startsWith('/docs/components')) return '/docs/components'
  if (pathname.startsWith('/docs/foundations')) return '/docs/foundations/colour'
  if (pathname === '/docs/ai-agents' || pathname === '/docs/mcp') return '/docs/ai-agents'
  return pathname.startsWith('/docs') ? '/docs' : undefined
}

export function SiteNav() {
  const pathname = usePathname()
  const section = sectionOf(pathname)
  return (
    <nav aria-label="Primary" className="site-nav">
      {links.map(({ href, label }) => (
        <Link key={href} href={href} aria-current={href === pathname ? 'page' : href === section ? 'true' : undefined}>{label}</Link>
      ))}
      <a href="https://github.com/Drewugbechie/Lithium-Design-System">GitHub</a>
    </nav>
  )
}
