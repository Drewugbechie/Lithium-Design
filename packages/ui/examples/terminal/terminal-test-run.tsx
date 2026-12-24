import { Terminal } from '@lithium-design/ui'

/** Finished and failed */
export default function TerminalTestRunExample() {
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 560 }}>
      <Terminal cwd="~/shop" command="npm test" output={'✓ basket adds shipping\n✓ basket counts items\n\n2 passed in 0.8 s'} />
      <Terminal cwd="~/shop" command="npm run build" state="failed" exitCode={1} output={'checkout.ts:42  Property "count" does not exist on type Item'} />
    </div>
  )
}
