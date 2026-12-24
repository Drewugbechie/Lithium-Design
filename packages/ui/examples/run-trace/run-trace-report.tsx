import { RunTrace } from '@lithium-design/ui'

/** Steps, tools and time */
export default function RunTraceReportExample() {
  return (
    <div style={{ width: '100%', maxWidth: 680 }}>
      <RunTrace
        label="Monthly report, run 214"
        spans={[
          { id: 'a', name: 'Report writer', kind: 'agent', start: 0, duration: 9400 },
          { id: 'b', name: 'Plan the work', kind: 'model', start: 0, duration: 1300, depth: 1 },
          { id: 'c', name: 'Read shop orders', kind: 'tool', start: 1350, duration: 2100, depth: 1 },
          { id: 'd', name: 'Read web orders', kind: 'tool', start: 1350, duration: 900, depth: 1, state: 'failed' },
          { id: 'e', name: 'Read web orders again', kind: 'tool', start: 2300, duration: 1500, depth: 1 },
          { id: 'f', name: 'Write the summary', kind: 'model', start: 3900, duration: 5500, depth: 1 },
        ]}
      />
    </div>
  )
}
