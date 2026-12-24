'use client'

import { useState } from 'react'
import { NotificationBell, NotificationList, type NotificationItem } from '@lithium-design/ui'

const DollarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
    <path d="M12 4v16M16 8.5c0-1.4-1.8-2.5-4-2.5s-4 1.1-4 2.75S9.8 11.5 12 12s4 1.25 4 3-1.8 2.75-4 2.75-4-1.1-4-2.5" />
  </svg>
)

const start: NotificationItem[] = [
  { id: '1', actor: { name: 'Dana Hughes', tone: 'orange' }, message: <><strong>Dana Hughes</strong> submitted 2 posts for Stir in strength</>, time: '12 min ago', unread: true },
  { id: '2', actor: { name: 'Sam Reyes', tone: 'blue' }, message: <><strong>Sam Reyes</strong> accepted your invite to Summer hydration</>, time: '1 h ago', unread: true },
  { id: '3', actor: { name: 'Priya Nair', tone: 'teal' }, message: <><strong>Priya Nair</strong> commented on Post 12: &ldquo;Can we move it to Friday?&rdquo;</>, time: 'Yesterday' },
  { id: '4', icon: <DollarIcon />, message: <>Payouts of <strong>$4,820</strong> were sent to 9 creators</>, time: 'Mon' },
]

/** Bell and inbox */
export default function NotificationListInboxExample() {
  const [items, setItems] = useState(start)
  const [open, setOpen] = useState(true)
  const unread = items.filter((item) => item.unread).length
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12, width: '100%', maxWidth: 400 }}>
      <NotificationBell count={unread} aria-expanded={open} onClick={() => setOpen(!open)} />
      {open ? (
        <NotificationList
          items={items}
          onMarkAllRead={() => setItems(items.map((item) => ({ ...item, unread: false })))}
          onSelect={(picked) => setItems(items.map((item) => (item.id === picked.id ? { ...item, unread: false } : item)))}
          emptyText="New posts, invites and payouts show up here."
        />
      ) : null}
    </div>
  )
}
