import { LineChart } from '@lithium-design/ui'

/** Two series */
export default function LineChartSessionsExample() {
  return <div style={{ width: '100%', maxWidth: 560, paddingTop: 24 }}><LineChart label="Sessions per day" labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']} series={[{ name: 'This week', color: 'blue', values: [320, 410, 380, 520, 610, 480, 450] }, { name: 'Last week', color: 'orange', values: [280, 300, 340, 360, 420, 400, 310] }]} /></div>
}
