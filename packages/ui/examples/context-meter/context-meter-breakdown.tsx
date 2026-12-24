import { ContextMeter } from '@lithium-design/ui'

/** What fills the context */
export default function ContextMeterBreakdownExample() {
  return (
    <div style={{ display: 'grid', gap: 28, justifyItems: 'start', width: '100%', maxWidth: 440 }}>
      <ContextMeter limit={200000} parts={[{ label: 'Files', tokens: 62000, color: 'blue' }, { label: 'Messages', tokens: 31000, color: 'teal' }, { label: 'Tools', tokens: 14000, color: 'purple' }]} />
      <ContextMeter variant="ring" used={168000} limit={200000} />
    </div>
  )
}
