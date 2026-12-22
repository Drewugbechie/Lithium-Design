import { SiteFooter } from '../../components/site-footer'
import { SiteHeader } from '../../components/site-header'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  )
}
