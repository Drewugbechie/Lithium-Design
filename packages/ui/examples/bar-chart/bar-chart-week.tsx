'use client'

import { BarChart } from '@lithium/ui'

const money = (v: number) => `$${v.toLocaleString('en-US')}`

/** Revenue this week */
export default function BarChartWeekExample() {
  return (
    <div style={{ width: '100%', maxWidth: 420, paddingTop: 32 }}>
      <BarChart
        label="Revenue by day this week, highest on Sunday"
        formatValue={money}
        data={[
          { label: 'Mon', value: 420 },
          { label: 'Tue', value: 610 },
          { label: 'Wed', value: 540 },
          { label: 'Thu', value: 760 },
          { label: 'Fri', value: 690 },
          { label: 'Sat', value: 380 },
          { label: 'Sun', value: 880 },
        ]}
      />
    </div>
  )
}
