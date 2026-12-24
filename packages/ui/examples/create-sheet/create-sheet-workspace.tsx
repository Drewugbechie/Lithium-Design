'use client'

import { useState } from 'react'
import { Button, CreateSheet, PlusIcon, type CreateSheetValue } from '@lithium-design/ui'

const glyph = (d: string) => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={d} /></svg>

const icons = [
  { value: 'star', name: 'Star', icon: glyph('M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z') },
  { value: 'heart', name: 'Heart', icon: glyph('M12 20.5s-8-4.6-8-10.6A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8 2.6c0 6-8 10.6-8 10.6z') },
  { value: 'bolt', name: 'Bolt', icon: glyph('M13.5 2L4.5 13.5h6.5L9.5 22l10-12.5h-6.6z') },
  { value: 'flag', name: 'Flag', icon: glyph('M5 2.5h1.8V4H19l-2.6 5 2.6 5H6.8v7.5H5z') },
  { value: 'bookmark', name: 'Bookmark', icon: glyph('M6 2.5h12a1 1 0 0 1 1 1v18l-7-4.6-7 4.6v-18a1 1 0 0 1 1-1z') },
  { value: 'cup', name: 'Cup', icon: glyph('M4 6h13v6a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6zM17 8h1.5a2.5 2.5 0 0 1 0 5H17zM3 20h15v1.5H3z') },
  { value: 'gift', name: 'Gift', icon: glyph('M3 8h18v4H3zM4.5 12h15v9h-15zM11 8h2v13h-2z') },
  { value: 'leaf', name: 'Leaf', icon: glyph('M20.5 3.5S8 3 5 10.5c-1.8 4.4 1 8.5 1 8.5l-2 2 1 1 2-2s4.1 2.8 8.5 1C23 18 20.5 3.5 20.5 3.5z') },
]

const taken = ['northside']

/** New workspace */
export default function CreateSheetWorkspaceExample() {
  const [open, setOpen] = useState(false)
  const [created, setCreated] = useState<CreateSheetValue | null>(null)
  const [error, setError] = useState<string | undefined>()
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
      <Button leadingIcon={<PlusIcon />} onClick={() => { setError(undefined); setOpen(true) }}>New workspace</Button>
      <span style={{ fontSize: '0.8125rem', color: 'var(--li-color-text-secondary)' }}>
        {created ? `Created ${created.name} with the ${created.icon} icon and ${created.theme} theme` : 'Try "Northside" to see the error'}
      </span>
      <CreateSheet
        open={open}
        onOpenChange={setOpen}
        icons={icons}
        defaultTheme="sky"
        description="Keep brands, campaigns and creators apart for each client you run."
        error={error}
        onCreate={(value) => {
          if (taken.includes(value.name.toLowerCase())) {
            setError(`A workspace called ${value.name} already exists`)
            return
          }
          setCreated(value)
          setOpen(false)
        }}
      />
    </div>
  )
}
