'use client'

import { useRef, useState } from 'react'
import { Avatar, InputChip } from '@lithium-design/ui'

/** Invited creators */
export default function InputChipInviteExample() {
  const [people, setPeople] = useState(['Dana Hughes', 'Sam Reyes', 'Priya Nair'])
  const listRef = useRef<HTMLDivElement>(null)
  const remove = (name: string, index: number) => {
    setPeople((list) => list.filter((p) => p !== name))
    // Focus the next chip's remove button, or the list's last one
    requestAnimationFrame(() => {
      const buttons = listRef.current?.querySelectorAll('button')
      buttons?.[Math.min(index, buttons.length - 1)]?.focus()
    })
  }
  return (
    <div ref={listRef} role="list" aria-label="Invited creators" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
      {people.map((name, index) => (
        <span role="listitem" key={name}>
          <InputChip label={name} avatar={<Avatar name={name} size="sm" />} onRemove={() => remove(name, index)} />
        </span>
      ))}
      <span role="listitem"><InputChip label="nairstudio.co" onRemove={() => {}} /></span>
    </div>
  )
}
