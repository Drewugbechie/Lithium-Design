'use client'

import { useState } from 'react'
import { ArtifactPanel, CodeBlock, CopyButton } from '@lithium-design/ui'

/** Document with versions */
export default function ArtifactPanelDocumentExample() {
  const [version, setVersion] = useState(3)
  const [view, setView] = useState('read')
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <ArtifactPanel title="Returns policy" kind="Document" views={[{ value: 'read', label: 'Read' }, { value: 'source', label: 'Source' }]} view={view} onViewChange={setView} version={version} versions={3} onVersionChange={setVersion} actions={<CopyButton iconOnly value="Returns policy" label="Copy document" />}>
        {view === 'source' ? <CodeBlock language="Markdown" code={'# Returns policy\n\nSend anything back within 30 days.'} /> : (
          <div className="li-prose">
            <h3>Returns policy</h3>
            <p>Send anything back within {version === 1 ? 14 : 30} days for a full refund. It only needs to be unused.</p>
            <ul><li>Start a return from your order page.</li><li>We email a label. Postage is free{version === 3 ? ' in the UK and EU' : ''}.</li><li>Your money is back within 5 working days.</li></ul>
          </div>
        )}
      </ArtifactPanel>
    </div>
  )
}
