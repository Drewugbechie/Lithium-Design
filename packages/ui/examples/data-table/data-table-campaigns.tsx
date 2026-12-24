'use client'

import { useMemo, useState } from 'react'
import { Avatar, Button, DataTable, Menu, MenuItem, MenuSeparator, ProgressBar, StatusChip, type SortState } from '@lithium-design/ui'

type Campaign = { id: string; name: string; code: string; status: 'Live' | 'Paused' | 'Draft'; budget: number; spend: number; roas: number | null; owner: string }

const campaigns: Campaign[] = [
  { id: '1042', name: 'Summer hydration', code: 'CMP-1042', status: 'Live', budget: 72, spend: 18240, roas: 4.8, owner: 'Sam Reyes' },
  { id: '1038', name: 'Stir in strength', code: 'CMP-1038', status: 'Live', budget: 96, spend: 9610, roas: 3.1, owner: 'Dana Hughes' },
  { id: '1031', name: 'Morning ritual', code: 'CMP-1031', status: 'Paused', budget: 41, spend: 4005, roas: 2.2, owner: 'Priya Nair' },
  { id: '1049', name: 'Iron boost Q3', code: 'CMP-1049', status: 'Draft', budget: 0, spend: 0, roas: null, owner: 'Leo Martins' },
  { id: '1027', name: 'Recovery week', code: 'CMP-1027', status: 'Live', budget: 58, spend: 6880, roas: 3.6, owner: 'Sam Reyes' },
]
const tone = { Live: 'success', Paused: 'warning', Draft: 'unknown' } as const
const money = (value: number) => value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })

/** Campaigns with sorting and selection */
export default function DataTableCampaignsExample() {
  const [sort, setSort] = useState<SortState>({ key: 'spend', direction: 'descending' })
  const [selected, setSelected] = useState<string[]>([])
  const rows = useMemo(() => {
    const sign = sort.direction === 'ascending' ? 1 : -1
    return [...campaigns].sort((a, b) => sign * (((a as Record<string, unknown>)[sort.key] as number ?? 0) - ((b as Record<string, unknown>)[sort.key] as number ?? 0)))
  }, [sort])
  return (
    <DataTable
      caption="Campaigns"
      rows={rows}
      getRowId={(row) => row.id}
      getRowLabel={(row) => row.name}
      sort={sort}
      onSortChange={setSort}
      selected={selected}
      onSelectedChange={setSelected}
      bulkActions={() => (
        <>
          <Button size="sm" variant="secondary">Pause</Button>
          <Button size="sm" variant="secondary">Export</Button>
        </>
      )}
      rowActions={(row) => (
        <Menu label={`Actions for ${row.name}`}>
          <MenuItem>Edit campaign</MenuItem>
          <MenuItem>Duplicate</MenuItem>
          <MenuSeparator />
          <MenuItem danger>Delete</MenuItem>
        </Menu>
      )}
      columns={[
        { key: 'name', header: 'Campaign', cell: (row) => (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{row.name}</span>
            <span style={{ fontSize: 'var(--li-font-size-xs)', color: 'var(--li-color-text-tertiary)' }}>{row.code}</span>
          </div>
        ) },
        { key: 'status', header: 'Status', stacked: 'summary', cell: (row) => <StatusChip size="xs" status={tone[row.status]}>{row.status}</StatusChip> },
        { key: 'budget', header: 'Budget used', width: '11rem', cell: (row) => <ProgressBar label={<span className="li-visually-hidden">{row.name} budget used</span>} value={row.budget} tone="budget" /> },
        { key: 'spend', header: 'Spend', align: 'end', sortable: true, cell: (row) => money(row.spend) },
        { key: 'roas', header: 'Return', align: 'end', sortable: true, cell: (row) => (row.roas == null ? '—' : `${row.roas.toFixed(1)}×`) },
        { key: 'owner', header: 'Owner', cell: (row) => <Avatar name={row.owner} size="sm" /> },
      ]}
    />
  )
}
