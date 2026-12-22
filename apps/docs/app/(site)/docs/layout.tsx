import { DocsNav } from '../../../components/docs-nav'
import { navigation } from '../../../lib/registry'

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="docs-shell">
      <aside className="docs-aside">
        <DocsNav groups={navigation} />
      </aside>
      <main id="content" className="docs-main">{children}</main>
    </div>
  )
}
