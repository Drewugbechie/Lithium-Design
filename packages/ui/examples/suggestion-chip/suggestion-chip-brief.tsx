'use client'

import { useState } from 'react'
import { SuggestionChip, Textarea } from '@lithium-design/ui'

const original = 'Show how you fit a protein shake into a busy morning. Keep it real: your kitchen, your routine, no studio lighting. Mention the 20 g of protein and the new vanilla flavour, and tag us so we can reshare.'

/** Suggestions under a brief */
export default function SuggestionChipBriefExample() {
  const [brief, setBrief] = useState(original)
  const [working, setWorking] = useState<string | null>(null)
  const run = (key: string, next: string) => {
    setWorking(key)
    setTimeout(() => {
      setBrief(next)
      setWorking(null)
    }, 1200)
  }
  return (
    <div style={{ display: 'grid', gap: '0.75rem', maxWidth: '40rem' }}>
      <Textarea label="Brief for creators" value={brief} onChange={(event) => setBrief(event.target.value)} rows={4} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        <SuggestionChip loading={working === 'short'} onClick={() => run('short', 'Show how a protein shake fits your busy morning, in your own kitchen. Mention the 20 g of protein and the new vanilla flavour, and tag us.')}>
          {working === 'short' ? 'Shortening' : 'Shorten to two sentences'}
        </SuggestionChip>
        <SuggestionChip loading={working === 'tags'} onClick={() => run('tags', `${brief} #morningroutine #proteinshake`)}>
          {working === 'tags' ? 'Adding hashtags' : 'Add hashtags'}
        </SuggestionChip>
        <SuggestionChip disabled>Translate to Spanish</SuggestionChip>
      </div>
    </div>
  )
}
