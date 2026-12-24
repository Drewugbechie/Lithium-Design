'use client'

import { useState } from 'react'
import { Stepper } from '@lithium-design/ui'

const steps = [
  { label: 'Brief' },
  { label: 'Creators' },
  { label: 'Budget' },
  { label: 'Review' },
]

/** Vertical, beside a form */
export default function StepperVerticalExample() {
  const [current, setCurrent] = useState(2)
  return (
    <div style={{ width: '100%', maxWidth: '16rem' }}>
      <Stepper steps={steps} current={current} orientation="vertical" onStepClick={setCurrent} />
    </div>
  )
}
