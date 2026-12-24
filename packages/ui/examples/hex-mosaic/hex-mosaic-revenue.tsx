import { HexMosaic, LegendList, type SeriesColor } from '@lithium-design/ui'

const items: { name: string; value: number; color: SeriesColor }[] = [
  { name: 'Stir in strength', value: 3420, color: 'purple' },
  { name: 'Healthier every day', value: 1880, color: 'blue' },
  { name: 'Iron boost Q3', value: 840, color: 'pink' },
  { name: 'Ambassador program', value: 610, color: 'orange' },
]
const sum = items.reduce((a, b) => a + b.value, 0)

/** Revenue share with its legend */
export default function HexMosaicRevenueExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, width: '100%', maxWidth: 420 }}>
      <HexMosaic items={items} total={8000} />
      <LegendList items={items.map((item) => ({ name: item.name, color: item.color, share: (item.value / sum) * 100, value: `$${item.value.toLocaleString('en-US')}` }))} />
    </div>
  )
}
