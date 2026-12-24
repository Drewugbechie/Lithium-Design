'use client'

/* Spec drawings for data components, which take render and format callbacks. */
import {
  Avatar, BarChart, Button, DataTable, DotMatrixChart, EmptyState, ErrorState, Menu, MenuItem, MenuSeparator, ProgressBar, StackedBarChart, StatusChip,
  type BarChartProps, type DataTableColumn, type DotMatrixChartProps, type StackedBarChartProps,
} from '@lithium-design/ui'

const money = (value: number) => `$${value.toLocaleString('en-US')}`

export function MoneyBarChart(props: Omit<BarChartProps, 'formatValue'>) {
  return <BarChart {...props} formatValue={money} />
}
export function MoneyDotMatrix(props: Omit<DotMatrixChartProps, 'formatValue'>) {
  return <DotMatrixChart {...props} formatValue={money} />
}
export function MoneyStackedBars(props: Omit<StackedBarChartProps, 'formatValue'>) {
  return <StackedBarChart {...props} formatValue={money} />
}

type Campaign = { id: string; name: string; code: string; status: 'Live' | 'Paused' | 'Draft'; budget: number; spend: number; roas: number | null; owner: string }
const campaigns: Campaign[] = [
  { id: '1042', name: 'Summer hydration', code: 'CMP-1042', status: 'Live', budget: 72, spend: 18240, roas: 4.8, owner: 'Sam Reyes' },
  { id: '1038', name: 'Stir in strength', code: 'CMP-1038', status: 'Live', budget: 96, spend: 9610, roas: 3.1, owner: 'Dana Hughes' },
  { id: '1031', name: 'Morning ritual', code: 'CMP-1031', status: 'Paused', budget: 41, spend: 4005, roas: 2.2, owner: 'Priya Nair' },
]
const tone = { Live: 'success', Paused: 'warning', Draft: 'unknown' } as const
const columns: DataTableColumn<Campaign>[] = [
  {
    key: 'name', header: 'Campaign', cell: (row) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{row.name}</span>
        <span style={{ fontSize: 'var(--li-font-size-xs)', color: 'var(--li-color-text-tertiary)' }}>{row.code}</span>
      </div>
    ),
  },
  { key: 'status', header: 'Status', stacked: 'summary', cell: (row) => <StatusChip size="xs" status={tone[row.status]}>{row.status}</StatusChip> },
  { key: 'budget', header: 'Budget used', width: '10rem', cell: (row) => <ProgressBar label={<span className="li-visually-hidden">{row.name} budget used</span>} value={row.budget} tone="budget" /> },
  { key: 'spend', header: 'Spend', align: 'end', sortable: true, cell: (row) => money(row.spend) },
  { key: 'owner', header: 'Owner', cell: (row) => <Avatar name={row.owner} size="sm" /> },
]

/** The campaigns table in one state: rows, selected rows, loading, empty or error; stacked forces the phone layout. */
export function CampaignTable({ state = 'rows', selected = [], stack = 'auto' }: { state?: 'rows' | 'loading' | 'empty' | 'error'; selected?: string[]; stack?: 'auto' | 'always' | 'never' }) {
  return (
    <DataTable
      caption="Campaigns"
      rows={state === 'rows' ? campaigns : []}
      columns={columns}
      getRowId={(row) => row.id}
      getRowLabel={(row) => row.name}
      sort={{ key: 'spend', direction: 'descending' }}
      selected={selected}
      onSelectedChange={() => {}}
      stack={stack}
      loading={state === 'loading'}
      bulkActions={() => <><Button size="sm">Pause</Button><Button size="sm">Export</Button></>}
      rowActions={(row) => (
        <Menu label={`Actions for ${row.name}`}>
          <MenuItem>Edit campaign</MenuItem>
          <MenuItem>Duplicate</MenuItem>
          <MenuSeparator />
          <MenuItem danger>Delete</MenuItem>
        </Menu>
      )}
      {...(state === 'empty' ? { empty: <EmptyState size="compact" title="No campaigns match these filters" description="Try fewer filters or a wider date range." actions={<Button size="sm">Clear filters</Button>} /> } : {})}
      {...(state === 'error' ? { error: <ErrorState size="compact" onRetry={() => {}} /> } : {})}
    />
  )
}
