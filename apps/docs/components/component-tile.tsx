import Link from 'next/link'

/** A catalogue card linking to a component page, where its variants, states and anatomy live. */
export function ComponentTile({ id, title, summary, planned }: { id: string; title: string; summary: string; planned: boolean }) {
  return (
    <Link href={`/docs/components/${id}`} className="component-tile" data-planned={planned || undefined}>
      <span className="component-tile-title">
        {title}
        {planned ? <span className="sidebar-tag">Planned</span> : null}
      </span>
      <span className="component-tile-summary">{summary}</span>
    </Link>
  )
}
