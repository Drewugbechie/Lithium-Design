import { ComponentTile } from '../../../../components/component-tile'
import { PageHeader } from '../../../../components/page-header'
import { componentGroups, counts } from '../../../../lib/registry'

export const metadata = { title: 'Components' }

export default function Components() {
  return (
    <article>
      <PageHeader overline="Components" title="All components">
        <p>{counts.built} components and patterns ship in <code>@lithium-design/ui</code>. The first three groups are for AI products and agents. Open any card for live previews, states, props, accessibility notes and source.</p>
      </PageHeader>
      {componentGroups.map(({ category, items }) => (
        <section className="catalog-group" key={category} aria-labelledby={`cat-${category.replace(/\W+/g, '-')}`}>
          <h2 id={`cat-${category.replace(/\W+/g, '-')}`}>{category}</h2>
          <ul className="component-grid">
            {items.map((item) => (
              <li key={item.id}>
                <ComponentTile id={item.id} title={item.title} summary={item.summary} planned={!item.implemented} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  )
}
