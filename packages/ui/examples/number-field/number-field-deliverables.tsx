'use client'

import { NumberField } from '@lithium-design/ui'

/** Deliverables */
export default function NumberFieldDeliverablesExample() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(12rem, 1fr))', gap: '1.25rem', width: '100%', maxWidth: '42rem' }}>
      <NumberField label="Posts per creator" defaultValue={3} min={1} max={10} description="Between 1 and 10" />
      <NumberField label="Stories per creator" defaultValue={2} min={0} max={10} />
      <NumberField label="Revisions allowed" defaultValue={0} min={0} max={5} description="Between 0 and 5" />
    </div>
  )
}
