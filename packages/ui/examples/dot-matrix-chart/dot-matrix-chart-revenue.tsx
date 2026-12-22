'use client'

import { DotMatrixChart } from '@lithium/ui'

const start = new Date(2026, 6, 6)
const data = Array.from({ length: 30 }, (_, i) => {
  const day = new Date(start)
  day.setDate(start.getDate() + i)
  return {
    label: day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    value: Math.round(280 + i * 21 + 90 * Math.sin(i * 1.3)),
  }
})

/** Daily revenue over 30 days */
export default function DotMatrixChartRevenueExample() {
  return (
    <div style={{ paddingTop: 32 }}>
      <DotMatrixChart data={data} max={1000} summary="Daily revenue over 30 days, rising from about $280 to $920" formatValue={(v) => `$${v.toLocaleString('en-US')}`} />
    </div>
  )
}
