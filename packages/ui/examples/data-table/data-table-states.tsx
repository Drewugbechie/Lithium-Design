'use client'

import { Button, DataTable } from '@lithium-design/ui'

const columns = [
  { key: 'name', header: 'Campaign' },
  { key: 'status', header: 'Status' },
  { key: 'spend', header: 'Spend', align: 'end' as const },
]

/** Loading, empty and error */
export default function DataTableStatesExample() {
  return (
    <div style={{ display: 'grid', gap: '1.5rem', width: '100%' }}>
      <DataTable caption="Campaigns" columns={columns} rows={[]} getRowId={() => ''} loading />
      <DataTable
        caption="Campaigns"
        columns={columns}
        rows={[]}
        getRowId={() => ''}
        empty={(
          <div style={{ display: 'grid', justifyItems: 'center', gap: '0.5rem' }}>
            <strong style={{ color: 'var(--li-color-text-primary)' }}>No campaigns match these filters</strong>
            <span>Try a wider date range or remove the “Paused” filter.</span>
            <Button size="sm" variant="secondary">Clear filters</Button>
          </div>
        )}
      />
      <DataTable
        caption="Campaigns"
        columns={columns}
        rows={[]}
        getRowId={() => ''}
        error={(
          <div style={{ display: 'grid', justifyItems: 'center', gap: '0.5rem' }}>
            <strong style={{ color: 'var(--li-color-text-primary)' }}>Campaigns didn’t load</strong>
            <span>Your data is safe. Check your connection and try again.</span>
            <Button size="sm" variant="ink">Try again</Button>
          </div>
        )}
      />
    </div>
  )
}
