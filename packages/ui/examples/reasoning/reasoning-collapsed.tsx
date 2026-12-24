import { Reasoning } from '@lithium-design/ui'

/** Finished and still thinking */
export default function ReasoningCollapsedExample() {
  return (
    <div style={{ display: 'grid', gap: 16, width: '100%', maxWidth: 480 }}>
      <Reasoning summary="Thought for 12 seconds" defaultOpen>
        <p>The totals differ by £240, which is exactly the shipping on order 1182.</p>
        <p>The report leaves shipping out and the invoice includes it, so both are right.</p>
      </Reasoning>
      <Reasoning summary="Comparing the two totals" active><p>Checking whether shipping is included in both.</p></Reasoning>
    </div>
  )
}
