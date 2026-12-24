import { MetricCard, Tray } from '@lithium-design/ui'

const Glyph = ({ d }: { d: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)

/** Tray of four */
export default function MetricCardTrayExample() {
  return (
    <Tray columns={4} style={{ width: '100%' }}>
      <MetricCard title="Attributed revenue" icon={<Glyph d="M4 19h16 M7 15l4-4 3 3 5-6" />} value="$18,420" change={{ value: 24.1, unit: '%' }} comparison="vs $14,850" />
      <MetricCard title="Return on spend" icon={<Glyph d="M20 11a8 8 0 1 0-2.3 5.7 M20 4v7h-7" />} value="2.7×" change={{ value: -0.4 }} comparison="vs 3.1×" />
      <MetricCard title="Live posts" icon={<Glyph d="M4 6h11v12H4z M15 10l5-3v10l-5-3" />} value="59" change={{ value: 11, decimals: 0 }} comparison="vs 48" />
      <MetricCard title="Cost per post" icon={<Glyph d="M4 12V5a1 1 0 0 1 1-1h7l8 8-8 8z" />} value="$142" change={{ value: 0, lowerIsBetter: true }} comparison="vs $142" />
    </Tray>
  )
}
