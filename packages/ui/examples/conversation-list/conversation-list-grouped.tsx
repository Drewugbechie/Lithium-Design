'use client'

import { useState } from 'react'
import { ConversationList } from '@lithium-design/ui'

const groups = [
  { label: 'Today', items: [{ id: '1', title: 'Late orders this week' }, { id: '2', title: 'Supplier research', state: 'running' as const }, { id: '3', title: 'Holiday rota', state: 'unread' as const }] },
  { label: 'Last 7 days', items: [{ id: '4', title: 'Rewrite the returns page in plainer English' }, { id: '5', title: 'Q4 revenue by region' }] },
]

/** Grouped by date */
export default function ConversationListGroupedExample() {
  const [open, setOpen] = useState('1')
  return <div style={{ width: 260 }}><ConversationList groups={groups} value={open} onSelect={setOpen} /></div>
}
