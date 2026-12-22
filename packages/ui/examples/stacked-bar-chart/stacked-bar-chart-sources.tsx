'use client'

import { StackedBarChart } from '@lithium/ui'

const days = [
  { label: 'Mon', fullLabel: 'Monday', values: [320, 140], changes: [4, -2] },
  { label: 'Tue', fullLabel: 'Tuesday', values: [410, 180], changes: [9, 3] },
  { label: 'Wed', fullLabel: 'Wednesday', values: [380, 210], changes: [-3, 11] },
  { label: 'Thu', fullLabel: 'Thursday', values: [520, 160], changes: [15, -6] },
  { label: 'Fri', fullLabel: 'Friday', values: [470, 240], changes: [12, -4] },
  { label: 'Sat', fullLabel: 'Saturday', values: [290, 120], changes: [-8, 0] },
  { label: 'Sun', fullLabel: 'Sunday', values: [610, 260], changes: [21, 8] },
]

/** Revenue by source */
export default function StackedBarChartSourcesExample() {
  return (
    <div style={{ width: '100%', maxWidth: 480, paddingTop: 96 }}>
      <StackedBarChart
        label="Revenue by source this week"
        series={[
          { name: 'Paid', color: 'blue' },
          { name: 'Organic', color: 'teal' },
        ]}
        formatValue={(v) => `$${v}`}
        data={days}
      />
    </div>
  )
}
