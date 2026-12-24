import { Gauge } from '@lithium-design/ui'

const insight = { title: 'On track, needs improvement', text: 'Sales are stable. Tighten deal execution to reach the next target.' }

/** Arc and ticks */
export default function GaugeSatisfactionExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 32, width: '100%' }}>
      <div style={{ flex: '1 1 280px', maxWidth: 340 }}>
        <Gauge value={85} caption="from 374 projects" insight={insight} />
      </div>
      <div style={{ flex: '1 1 280px', maxWidth: 340 }}>
        <Gauge value={75} variant="ticks" caption="from 120 surveys" />
      </div>
    </div>
  )
}
