'use client'

import { useState } from 'react'
import { Button, Checkbox, SegmentedControl, Sheet, SheetGroup, TextField } from '@lithium-design/ui'

/** Campaign filters */
export default function SheetFiltersExample() {
  const [open, setOpen] = useState(false)
  const [applied, setApplied] = useState('Live, Draft')
  const [live, setLive] = useState(true)
  const [paused, setPaused] = useState(false)
  const [draft, setDraft] = useState(true)
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
      <Button variant="secondary" onClick={() => setOpen(true)}>Filters</Button>
      <span style={{ fontSize: '0.8125rem', color: 'var(--li-color-text-secondary)' }}>Showing: {applied || 'All campaigns'}</span>
      <Sheet
        open={open}
        onOpenChange={setOpen}
        title="Filters"
        onDone={() => {
          setApplied([live && 'Live', paused && 'Paused', draft && 'Draft'].filter(Boolean).join(', '))
          setOpen(false)
        }}
      >
        <SheetGroup label="Status">
          <Checkbox label="Live" checked={live} onChange={(e) => setLive(e.target.checked)} />
          <Checkbox label="Paused" checked={paused} onChange={(e) => setPaused(e.target.checked)} />
          <Checkbox label="Draft" checked={draft} onChange={(e) => setDraft(e.target.checked)} />
        </SheetGroup>
        <SheetGroup label="Platform">
          <SegmentedControl aria-label="Platform" defaultValue="all" options={[{ value: 'all', label: 'All' }, { value: 'ig', label: 'Instagram' }, { value: 'tt', label: 'TikTok' }, { value: 'yt', label: 'YouTube' }]} />
        </SheetGroup>
        <SheetGroup label="Budget">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            <TextField label="Minimum" defaultValue="$1,000" />
            <TextField label="Maximum" defaultValue="$25,000" />
          </div>
        </SheetGroup>
      </Sheet>
    </div>
  )
}
