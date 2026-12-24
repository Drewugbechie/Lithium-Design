import { CopyButton } from '@lithium-design/ui'

/** With text and icon only */
export default function CopyButtonCopiesExample() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <CopyButton value="https://example.com/share/8f2k" label="Copy link" />
      <CopyButton value="https://example.com/share/8f2k" label="Copy link" iconOnly />
    </div>
  )
}
