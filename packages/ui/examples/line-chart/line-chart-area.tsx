import { LineChart } from '@lithium-design/ui'

/** Area */
export default function LineChartAreaExample() {
  return <div style={{ width: '100%', maxWidth: 560, paddingTop: 24 }}><LineChart area label="Tokens per month, in thousands" labels={['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']} series={[{ name: 'Tokens', color: 'purple', values: [120, 180, 240, 220, 390, 460] }]} /></div>
}
