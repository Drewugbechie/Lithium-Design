import { BellIcon, HomeIcon, MegaphoneIcon, MobileTabBar, MobileTopBar, PlusIcon, StatusChip, UsersIcon } from '@lithium-design/ui'

const rows = [
  { name: 'Summer hydration', status: 'success' as const, label: 'Live' },
  { name: 'Morning ritual', status: 'warning' as const, label: 'Paused' },
  { name: 'Iron boost Q3', status: 'unknown' as const, label: 'Draft' },
]

/** Phone layout */
export default function MobileTabBarCampaignsExample() {
  return (
    <div style={{ width: '22.5rem', maxWidth: '100%', borderRadius: '1.75rem', overflow: 'hidden', background: 'var(--li-color-bg-canvas)', boxShadow: '0 0 0 1px var(--li-color-border-default)' }}>
      <MobileTopBar title="Campaigns" backHref="#" action={<button type="button" className="li-top-bar-back" aria-label="New campaign" style={{ border: 0, background: 'transparent', color: 'var(--li-color-action-primary)' }}><PlusIcon size={20} /></button>} />
      <div style={{ padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {rows.map((r) => (
          <div key={r.name} style={{ height: '3.25rem', padding: '0 0.75rem', borderRadius: '0.75rem', background: 'var(--li-color-bg-surface)', display: 'flex', alignItems: 'center', gap: '0.625rem', fontSize: '0.875rem' }}>
            <span style={{ flex: 1 }}>{r.name}</span>
            <StatusChip status={r.status} size="xs">{r.label}</StatusChip>
          </div>
        ))}
      </div>
      <MobileTabBar
        current="#campaigns"
        items={[
          { label: 'Home', href: '#home', icon: <HomeIcon /> },
          { label: 'Campaigns', href: '#campaigns', icon: <MegaphoneIcon /> },
          { label: 'Creators', href: '#creators', icon: <UsersIcon /> },
          { label: 'Alerts', href: '#alerts', icon: <BellIcon />, badge: 2 },
        ]}
      />
    </div>
  )
}
