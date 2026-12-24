import { LegendList } from '@lithium-design/ui'

/** Revenue by campaign */
export default function LegendListRevenueExample() {
  return (
    <LegendList
      style={{ width: '100%', maxWidth: 440 }}
      items={[
        { name: 'Healthier every day', share: 28, value: '$1,880', color: 'teal', change: { value: 4, unit: '%', decimals: 0 } },
        { name: 'Stir in strength', share: 51, value: '$3,420', color: 'blue', change: { value: 12, unit: '%', decimals: 0 } },
        { name: 'Ambassador program', share: 9, value: '$610', color: 'purple', change: { value: 0 } },
        { name: 'Iron boost Q3', share: 12, value: '$840', color: 'orange', change: { value: -3, unit: '%', decimals: 0 } },
      ]}
    />
  )
}
