'use client'

/* Spec drawings for overlays and navigation, which take callbacks. Callbacks are no-ops: these are pictures of a state. */
import {
  Banner, Breadcrumbs, ErrorState, Menu, MenuCheckboxItem, MenuGroup, MenuItem, MenuSeparator, NotificationBell, NotificationList, Pagination, Stepper, Toast,
  type BreadcrumbItem, type NotificationItem, type StepperStep, type ToastOptions,
} from '@lithium-design/ui'
import { useState, type ReactNode } from 'react'

const none = () => {}

export function StaticToast(props: ToastOptions & { withAction?: string }) {
  const { withAction, ...toast } = props
  return <Toast toast={{ id: 1, ...toast, ...(withAction ? { action: { label: withAction, onClick: none } } : {}) }} duration={600_000} onDismiss={none} />
}

export function StaticBanner({ children, link, dismissible = true, icon }: { children: ReactNode; link?: string; dismissible?: boolean; icon?: 'info' | 'warning' }) {
  return (
    <Banner {...(icon ? { icon } : {})} {...(link ? { action: <a href="#status">{link}</a> } : {})} {...(dismissible ? { onDismiss: none } : {})}>
      {children}
    </Banner>
  )
}

export function StaticBreadcrumbs({ items, maxItems }: { items: BreadcrumbItem[]; maxItems?: number }) {
  return <Breadcrumbs homeHref="#" onNavigate={none} items={items} {...(maxItems ? { maxItems } : {})} />
}

export function StaticPagination({ page, compact = false }: { page: number; compact?: boolean }) {
  return <Pagination page={page} total={248} pageSize={10} onPageChange={none} compact={compact} {...(compact ? {} : { pageSizeOptions: [10, 25, 50, 100], onPageSizeChange: none })} />
}

export function StaticStepper({ steps, current, orientation }: { steps: StepperStep[]; current: number; orientation?: 'horizontal' | 'vertical' }) {
  return <Stepper steps={steps} current={current} onStepClick={none} {...(orientation ? { orientation } : {})} />
}

export function ColumnsMenu({ searchable = false, query }: { searchable?: boolean; query?: string }) {
  const [visible, setVisible] = useState(['Status', 'Budget used', 'Spend'])
  const columns = query === undefined ? ['Status', 'Budget used', 'Spend', 'Return', 'Owner'] : []
  return (
    <Menu label="Choose columns" trigger="Columns" align="start" searchable={searchable}>
      <MenuGroup label="Columns">
        {columns.map((column) => (
          <MenuCheckboxItem key={column} checked={visible.includes(column)} onCheckedChange={(on) => setVisible((list) => (on ? [...list, column] : list.filter((c) => c !== column)))}>
            {column}
          </MenuCheckboxItem>
        ))}
      </MenuGroup>
    </Menu>
  )
}

const glyph = (d: string) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)
export function ActionsMenu() {
  return (
    <Menu label="Actions for Summer hydration">
      <MenuItem icon={glyph('M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4')} shortcut="E">Edit campaign</MenuItem>
      <MenuItem icon={glyph('M8 8h12v12H8zM16 8V4H4v12h4')} shortcut="⌘D">Duplicate</MenuItem>
      <MenuItem icon={glyph('M9 5v14M15 5v14')}>Pause</MenuItem>
      <MenuItem icon={glyph('M3 4h18v5H3zM5 9v11h14V9M10 13h4')} disabled>Archive</MenuItem>
      <MenuSeparator />
      <MenuItem icon={glyph('M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3')} danger>Delete</MenuItem>
    </Menu>
  )
}

const inbox: NotificationItem[] = [
  { id: '1', actor: { name: 'Dana Hughes', tone: 'orange' }, message: <><strong>Dana Hughes</strong> submitted 2 posts for Stir in strength</>, time: '12 min ago', unread: true },
  { id: '2', actor: { name: 'Sam Reyes', tone: 'blue' }, message: <><strong>Sam Reyes</strong> accepted your invite to Summer hydration</>, time: '1 h ago', unread: true },
  { id: '3', actor: { name: 'Priya Nair', tone: 'teal' }, message: <><strong>Priya Nair</strong> commented on Post 12</>, time: 'Yesterday' },
]
export function StaticNotifications({ state = 'items', unreadOnly = false }: { state?: 'items' | 'empty' | 'loading'; unreadOnly?: boolean }) {
  const items = state === 'items' ? (unreadOnly ? inbox.filter((i) => i.unread) : inbox) : []
  return <NotificationList items={items} loading={state === 'loading'} onMarkAllRead={none} onSelect={none} emptyText="New posts, invites and payouts show up here." />
}
export function StaticBell({ count }: { count: number }) {
  return <NotificationBell count={count} onClick={none} />
}

export function StaticError({ kind, retrying = false, compact = false, title, description }: { kind?: 'failed' | 'not-found' | 'no-access'; retrying?: boolean; compact?: boolean; title?: string; description?: string }) {
  return (
    <ErrorState
      {...(kind ? { kind } : {})}
      {...(title ? { title } : {})}
      {...(description ? { description } : {})}
      size={compact ? 'compact' : 'page'}
      {...(kind === 'no-access' || kind === 'not-found' ? {} : { onRetry: none, retrying })}
    />
  )
}
