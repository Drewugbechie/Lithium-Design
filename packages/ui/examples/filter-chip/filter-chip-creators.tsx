'use client'

import { useState } from 'react'
import { FilterChip } from '@lithium-design/ui'

const filters = [
  { id: 'active', label: 'Active', count: 48 },
  { id: 'instagram', label: 'Instagram', count: 126 },
  { id: 'tiktok', label: 'TikTok', count: 64 },
  { id: 'youtube', label: 'YouTube', count: 18 },
  { id: 'paused', label: 'Paused', count: 9 },
]

/** Creator filters */
export default function FilterChipCreatorsExample() {
  const [on, setOn] = useState(['active', 'instagram'])
  return (
    <div role="group" aria-label="Filters" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
      {filters.map((f) => (
        <FilterChip key={f.id} count={f.count} pressed={on.includes(f.id)} onPressedChange={(p) => setOn((list) => (p ? [...list, f.id] : list.filter((x) => x !== f.id)))}>
          {f.label}
        </FilterChip>
      ))}
      {on.length > 1 ? <button type="button" className="li-button" data-variant="ghost" data-size="sm" onClick={() => setOn([])}>Clear all</button> : null}
    </div>
  )
}
