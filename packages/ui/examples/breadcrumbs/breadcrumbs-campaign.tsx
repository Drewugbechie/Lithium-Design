'use client'

import { Breadcrumbs } from '@lithium-design/ui'

/** Full and collapsed paths */
export default function BreadcrumbsCampaignExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Breadcrumbs homeHref="#" onNavigate={() => {}} items={[{ label: 'Campaigns', href: '#' }, { label: 'Summer hydration', href: '#' }, { label: 'Content' }]} />
      <Breadcrumbs
        label="Breadcrumb, collapsed"
        homeHref="#"
        onNavigate={() => {}}
        items={[{ label: 'Campaigns', href: '#' }, { label: 'Summer hydration', href: '#' }, { label: 'Content', href: '#' }, { label: 'Dana Hughes', href: '#' }, { label: 'Post 12' }]}
      />
    </div>
  )
}
