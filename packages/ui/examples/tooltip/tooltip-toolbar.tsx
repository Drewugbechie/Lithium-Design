import { IconButton, Tooltip } from '@lithium/ui'

const icon = (d: string) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)

/** Icon toolbar */
export default function TooltipToolbarExample() {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', paddingTop: '2.5rem' }}>
      <Tooltip content="Filter" shortcut="F">
        <IconButton aria-label="Filter" icon={icon('M4 6h16M7 12h10M10 18h4')} />
      </Tooltip>
      <Tooltip content="Refresh data" shortcut="R">
        <IconButton aria-label="Refresh data" icon={icon('M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7')} />
      </Tooltip>
      <Tooltip content="Download CSV">
        <IconButton aria-label="Download CSV" icon={icon('M12 4v11M7 10l5 5 5-5M5 19h14')} />
      </Tooltip>
    </div>
  )
}
