import { Sparkline } from '@lithium-design/ui'

/** Beside a number */
export default function SparklineTrendsExample() {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32 }}><span className="li-row"><span>1,284 orders</span><Sparkline label="Up from 900 over 8 weeks" values={[9, 10, 9.4, 11, 10.8, 12, 12.2, 12.8]} /></span><span className="li-row"><span>31 refunds</span><Sparkline color="orange" label="Down from 48 over 8 weeks" values={[48, 44, 46, 40, 41, 36, 33, 31]} /></span></div>
}
