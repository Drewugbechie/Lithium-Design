'use client'

import { RadioGroup } from '@lithium-design/ui'

/** Who can apply */
export default function RadioGroupAccessExample() {
  return (
    <RadioGroup
      label="Who can apply"
      defaultValue="invited"
      options={[
        { value: 'anyone', label: 'Anyone with the link', description: 'Creators outside your list can apply; you approve each one.' },
        { value: 'invited', label: 'Invited creators only', description: 'Only people you invite see the brief.' },
        { value: 'approved', label: 'Approved creators', description: 'Creators who have worked with you before.' },
      ]}
    />
  )
}
