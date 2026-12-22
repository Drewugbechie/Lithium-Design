import Link from 'next/link'
import { Logo } from './brand'
import { ThemeToggle } from './theme-toggle'

export function SiteHeader() {
  return (
    <header className="site-header">
      {/* The inner row shares the page's column, so the logo lines up with the content below it */}
      <div className="site-header-inner">
        <Link className="wordmark" href="/" aria-label="LithiumUI home">
          <Logo />
        </Link>
        <nav aria-label="Primary" className="site-nav">
          <Link href="/docs">Docs</Link>
          <Link href="/docs/components">Components</Link>
          <Link href="/docs/foundations/colour">Foundations</Link>
          <Link href="/docs/ai-agents">For agents</Link>
          <a href="https://github.com/Drewugbechie/Lithium-Design-System">GitHub</a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}
