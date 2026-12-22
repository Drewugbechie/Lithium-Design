import { DocsNav } from '../../../components/docs-nav'
import { OnThisPage } from '../../../components/on-this-page'
import { PageTurn } from '../../../components/page-turn'
import { navigation } from '../../../lib/registry'

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="docs-shell">
      <aside className="docs-aside">
        <DocsNav groups={navigation} />
      </aside>
      <main id="content" className="docs-main">
        {children}
        <PageTurn groups={navigation} />
      </main>
      <div className="docs-toc">
        <OnThisPage />
      </div>
    </div>
  )
}
