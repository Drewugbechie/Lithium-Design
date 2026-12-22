import Link from 'next/link'
import { Logo } from './brand'
import { SiteNav } from './site-nav'
import { ThemeToggle } from './theme-toggle'

export function SiteHeader() {
  return (
    <header className="site-header">
      {/* The inner row shares the page's column, so the logo lines up with the content below it */}
      <div className="site-header-inner">
        <Link className="wordmark" href="/" aria-label="LithiumUI home">
          <Logo />
        </Link>
        <SiteNav />
        <ThemeToggle />
      </div>
    </header>
  )
}
