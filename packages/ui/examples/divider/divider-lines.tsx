import { Divider } from '@lithium-design/ui'

/** Plain, with words and upright */
export default function DividerLinesExample() {
  return <div style={{ display: 'grid', gap: 24, width: 320, maxWidth: '100%' }}><Divider /><Divider label="or" /><div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><span>Drafts</span><Divider orientation="vertical" /><span>Sent</span></div></div>
}
