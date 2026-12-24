'use client'

import { useState } from 'react'
import { Attachment, ContextMeter, IconButton, ModelPicker, PaperclipIcon, PromptInput, VoiceInput } from '@lithium-design/ui'

const models = [
  { value: 'deep', name: 'Deep', description: 'Hard problems and long documents' },
  { value: 'balanced', name: 'Balanced', description: 'Everyday work' },
  { value: 'quick', name: 'Quick', description: 'Short answers, right away' },
]

/** Full composer */
export default function PromptInputComposerExample() {
  const [streaming, setStreaming] = useState(false)
  const [file, setFile] = useState(true)
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <PromptInput
        placeholder="Ask about this quarter’s numbers"
        status={streaming ? 'streaming' : 'ready'}
        onSubmit={() => setStreaming(true)}
        onStop={() => setStreaming(false)}
        attachments={file ? <Attachment name="q4-revenue.csv" meta="CSV · 84 KB" onRemove={() => setFile(false)} /> : null}
        tools={
          <>
            <IconButton size="sm" variant="ghost" aria-label="Attach a file" icon={<PaperclipIcon size={18} />} />
            <ModelPicker models={models} defaultValue="balanced" />
          </>
        }
        actions={<><ContextMeter variant="ring" used={42000} limit={200000} /><VoiceInput /></>}
        hint="Check important facts. Answers can be wrong."
      />
    </div>
  )
}
