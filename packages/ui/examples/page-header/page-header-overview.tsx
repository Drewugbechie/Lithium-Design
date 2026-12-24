'use client'

import { Button, CalendarIcon, DownloadIcon, GridIcon, IconButton, PageHeader, PlusIcon, RefreshIcon, SegmentedControl } from '@lithium-design/ui'

/** Overview with filters */
export default function PageHeaderOverviewExample() {
  return (
    <PageHeader
      title="Overview"
      icon={<GridIcon />}
      actions={<>
        <IconButton icon={<RefreshIcon />} aria-label="Refresh" />
        <Button variant="secondary" leadingIcon={<DownloadIcon />}>Export</Button>
        <Button leadingIcon={<PlusIcon />}>New campaign</Button>
      </>}
      filters={<>
        <Button variant="secondary" leadingIcon={<CalendarIcon />}>Last 30 days</Button>
        <SegmentedControl aria-label="Campaigns to show" defaultValue="all" options={[{ value: 'all', label: 'All campaigns' }, { value: 'active', label: 'Active' }, { value: 'action', label: 'Needs action' }]} />
      </>}
      meta="Updated 4 min ago"
    />
  )
}
