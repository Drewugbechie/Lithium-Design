'use client'

import { useState } from 'react'
import { Combobox } from '@lithium-design/ui'

const interests = [
  { value: 'fitness', label: 'Fitness', count: 128 },
  { value: 'nutrition', label: 'Nutrition', count: 86 },
  { value: 'running', label: 'Running', count: 64 },
  { value: 'recovery', label: 'Recovery', count: 41 },
  { value: 'yoga', label: 'Yoga', count: 39 },
  { value: 'strength', label: 'Strength training', count: 37 },
  { value: 'resistance', label: 'Resistance bands', count: 9 },
]

/** Audience interests */
export default function ComboboxAudienceExample() {
  const [value, setValue] = useState(['fitness', 'nutrition'])
  return (
    <div style={{ maxWidth: '26rem' }}>
      <Combobox
        label="Interests"
        options={interests}
        value={value}
        onValueChange={setValue}
        placeholder="Search interests"
        countLabel="creators"
        description="Creators whose followers care about these topics see the brief."
        {...(value.length === 0 ? { error: 'Pick at least one interest' } : {})}
      />
    </div>
  )
}
