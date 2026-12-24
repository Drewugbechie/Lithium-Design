'use client'

import { useState } from 'react'
import { CalendarIcon, EditIcon, PromptSuggestions, SearchIcon, UsersIcon } from '@lithium-design/ui'

const suggestions = [
  { title: 'Summarise this week', detail: 'Orders, refunds and what changed', icon: <CalendarIcon /> },
  { title: 'Find unhappy customers', detail: 'From reviews and support tickets', icon: <SearchIcon /> },
  { title: 'Draft a launch email', detail: 'In the voice of your last three', icon: <EditIcon /> },
  { title: 'Compare two suppliers', detail: 'On price, speed and returns', icon: <UsersIcon /> },
]

/** Empty conversation */
export default function PromptSuggestionsStartExample() {
  const [chosen, setChosen] = useState('')
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 560 }}>
      <PromptSuggestions suggestions={suggestions} onSelect={setChosen} />
      <span className="li-note" role="status">{chosen ? `Sent: ${chosen}` : 'Pick one to send it'}</span>
    </div>
  )
}
