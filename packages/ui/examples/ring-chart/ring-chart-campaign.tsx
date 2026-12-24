import { RingChart } from '@lithium-design/ui'

/** Budget and posts */
export default function RingChartCampaignExample() {
  return (
    <RingChart
      rings={[
        { label: 'Budget used', value: 72, color: 'blue', detail: '$3,600 of $5,000' },
        { label: 'Posts live', value: 48, color: 'teal', detail: '24 of 50' },
      ]}
    />
  )
}
