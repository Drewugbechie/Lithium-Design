import { FunnelChart } from '@lithium-design/ui'

/** Sign-up steps */
export default function FunnelChartSignupExample() {
  return <div style={{ width: '100%', maxWidth: 440 }}><FunnelChart label="Sign-up" steps={[{ label: 'Visited pricing', value: 4820 }, { label: 'Started sign-up', value: 1930 }, { label: 'Confirmed email', value: 1410 }, { label: 'Sent a first message', value: 980 }]} /></div>
}
