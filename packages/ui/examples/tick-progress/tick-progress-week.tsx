import { TickProgress } from '@lithium-design/ui'

/** This week */
export default function TickProgressWeekExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 40 }}>
      <TickProgress label="Posts approved" value={12} max={32} change={{ value: 3, decimals: 0 }} />
      <TickProgress label="Creators onboarded" value={5} max={12} color="teal" change={{ value: 2, decimals: 0 }} />
      <TickProgress size="sm" value={7} max={20} />
    </div>
  )
}
