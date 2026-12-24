import { StatusChip } from '@lithium-design/ui'

const statuses = [
  { status: 'success', label: 'Live' },
  { status: 'info', label: 'In review' },
  { status: 'danger', label: 'Overdue' },
  { status: 'warning', label: 'Paused' },
  { status: 'unknown', label: 'Draft' },
] as const

/** Sizes: 36, 24 and 20 */
export default function StatusChipSizesExample() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      {(['md', 'sm', 'xs'] as const).map((size) => (
        <div key={size} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: size === 'md' ? 12 : 8 }}>
          {statuses.map(({ status, label }) => <StatusChip key={status} size={size} status={status}>{label}</StatusChip>)}
        </div>
      ))}
    </div>
  )
}
