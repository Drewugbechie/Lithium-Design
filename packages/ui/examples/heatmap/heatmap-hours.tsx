import { Heatmap } from '@lithium-design/ui'

/** Busy hours */
export default function HeatmapHoursExample() {
  return <div style={{ width: '100%', maxWidth: 520 }}><Heatmap label="Messages by day and time" columns={['8', '10', '12', '14', '16', '18']} showValues rows={[{ label: 'Mon', values: [4, 18, 26, 22, 14, 3] }, { label: 'Tue', values: [6, 21, 30, 28, 17, 5] }, { label: 'Wed', values: [3, 16, 24, 31, 20, 6] }, { label: 'Thu', values: [8, 27, 38, 35, 24, 9] }, { label: 'Fri', values: [5, 19, 22, 12, 6, 0] }]} /></div>
}
