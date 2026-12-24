import Link from 'next/link'
import { Avatar } from '@lithium-design/ui'
import { Logo } from './brand'

const repo = 'https://github.com/Drewugbechie/Lithium-Design'

const columns = [
  {
    title: 'Docs',
    links: [
      { label: 'Introduction', href: '/docs' },
      { label: 'Installation', href: '/docs/installation' },
      { label: 'Components', href: '/docs/components' },
      { label: 'Foundations', href: '/docs/foundations/colour' },
    ],
  },
  {
    title: 'For agents',
    links: [
      { label: 'Agent guide', href: '/docs/ai-agents' },
      { label: 'MCP server', href: '/docs/mcp' },
      { label: 'llms.txt', href: '/llms.txt' },
      { label: 'Registry JSON', href: '/registry/v1/index.json' },
    ],
  },
  {
    title: 'Help and feedback',
    links: [
      { label: 'Report a problem', href: `${repo}/issues/new` },
      { label: 'Open issues', href: `${repo}/issues` },
      { label: 'Source on GitHub', href: repo },
      { label: 'Follow @LithiumUI', href: 'https://x.com/LithiumUI' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <Link href="/" className="wordmark" aria-label="LithiumUI home">
            <Logo />
          </Link>
          <p>Lightweight components, tokens and guidance for people and the agents that build with them.</p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="site-footer-col">
            <h2>{column.title}</h2>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith('/') && !link.href.includes('.') ? <Link href={link.href}>{link.label}</Link> : <a href={link.href}>{link.label}</a>}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="site-footer-base">
        <span>© {new Date().getFullYear()} Lithium Design. Checked against WCAG 2.2 AA.</span>
        <span className="site-credit">
          <span>Built by</span>
          <a href="https://www.drewugbechie.com" target="_blank" rel="noopener">
            {/* The name is written beside it, so the initials stay out of the link's name */}
            <Avatar name="Drew Ugbechie" size="sm" tone="blue" aria-hidden="true" />
            <span>Drew Ugbechie</span>
            <span className="li-visually-hidden">(opens in a new tab)</span>
          </a>
        </span>
      </div>
    </footer>
  )
}
