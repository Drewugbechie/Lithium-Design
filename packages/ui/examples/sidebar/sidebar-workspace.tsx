'use client'

import { useState } from 'react'
import { Avatar, CompassIcon, GridIcon, IconButton, MegaphoneIcon, MessageIcon, MoreIcon, SearchIcon, Sidebar, SidebarItem, SidebarSection, Switch, UsersIcon } from '@lithium-design/ui'

/** Brand workspace */
export default function SidebarWorkspaceExample() {
  const [collapsed, setCollapsed] = useState(false)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: 'fit-content' }}>
      <Switch label="Collapse to icons" checked={collapsed} onChange={(event) => setCollapsed(event.target.checked)} />
      <div style={{ height: '38rem' }}>
        <Sidebar
          collapsed={collapsed}
          header={collapsed ? <span aria-label="Northside Nutrition" style={{ width: '2.25rem', height: '2.25rem', borderRadius: '0.625rem', background: 'var(--li-color-action-primary)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>N</span> : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
              <span aria-hidden="true" style={{ width: '2.25rem', height: '2.25rem', borderRadius: '0.625rem', background: 'var(--li-color-action-primary)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>N</span>
              <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Northside Nutrition</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--li-color-text-tertiary)' }}>Brand workspace</span>
              </span>
            </div>
          )}
          footer={collapsed ? <Avatar name="Maya Brooks" tone="purple" /> : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
              <Avatar name="Maya Brooks" tone="purple" />
              <span style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Maya Brooks</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--li-color-text-tertiary)' }}>Plan and billing</span>
              </span>
              <IconButton icon={<MoreIcon />} aria-label="Account menu" variant="ghost" size="sm" />
            </div>
          )}
        >
          {collapsed ? null : (
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', height: '2.25rem', padding: '0 0.625rem', borderRadius: '0.625rem', background: 'var(--li-color-bg-sunken)', color: 'var(--li-color-text-tertiary)', fontSize: '0.875rem' }}>
              <SearchIcon />
              <input type="search" placeholder="Search" aria-label="Search" style={{ flex: 1, minWidth: 0, border: 0, background: 'transparent', font: 'inherit', color: 'var(--li-color-text-primary)', outline: 'none' }} />
            </label>
          )}
          <SidebarSection>
            <SidebarItem href="#" label="Overview" icon={<GridIcon />} current />
            <SidebarItem href="#" label="Messages" icon={<MessageIcon />} badge={3} />
          </SidebarSection>
          <SidebarSection title="Work">
            <SidebarItem href="#" label="Discover" icon={<CompassIcon />} />
            <SidebarItem href="#" label="Campaigns" icon={<MegaphoneIcon />} />
            <SidebarItem href="#" label="Creators" icon={<UsersIcon />} count={48} />
          </SidebarSection>
        </Sidebar>
      </div>
    </div>
  )
}
