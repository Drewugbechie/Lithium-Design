'use client'

import { Slider } from '@lithium-design/ui'

const followers = (n: number) => (n >= 100 ? '100K+' : n === 0 ? '0' : `${n}K`)

/** Creator filters */
export default function SliderCreatorFiltersExample() {
  return (
    <div style={{ display: 'grid', gap: '1.75rem', maxWidth: '20rem' }}>
      <Slider label="Follower range" defaultValue={[10, 75]} min={0} max={100} step={5} formatValue={followers} showScale />
      <Slider label="Engagement rate" defaultValue={3.5} min={0} max={10} step={0.5} formatValue={(n) => `At least ${n}%`} />
      <Slider label="Match strictness" defaultValue={60} formatValue={(n) => `${n}%`} />
    </div>
  )
}
