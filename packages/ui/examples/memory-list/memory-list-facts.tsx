'use client'

import { useState } from 'react'
import { MemoryList } from '@lithium-design/ui'

/** Facts you can edit and forget */
export default function MemoryListFactsExample() {
  const [items, setItems] = useState([
    { id: '1', text: 'You write in British English.', source: 'You said so on 3 Dec' },
    { id: '2', text: 'Reports go to Dana and Sam.', source: 'From a chat on 28 Nov' },
    { id: '3', text: 'Your financial year starts in April.', source: 'From Settings' },
  ])
  return <div style={{ width: '100%', maxWidth: 460 }}><MemoryList items={items} onForget={(id) => setItems(items.filter((item) => item.id !== id))} /></div>
}
