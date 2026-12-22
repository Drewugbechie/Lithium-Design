import { RingChart } from '@lithium/ui'

/** Budget and posts */
export default function RingChartCampaignExample() {
  return (
    <div style={{ paddingTop: 24 }}>
      <RingChart
        rings={[
          { label: 'Budget used', value: 72, color: 'blue', detail: '$3,600 of $5,000' },
          { label: 'Posts live', value: 48, color: 'teal', detail: '24 of 50' },
        ]}
      />
    </div>
  )
}
