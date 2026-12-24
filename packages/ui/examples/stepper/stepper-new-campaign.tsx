'use client'

import { useState } from 'react'
import { Button, Stepper } from '@lithium-design/ui'

const steps = [{ label: 'Brief' }, { label: 'Creators' }, { label: 'Budget' }, { label: 'Review' }]

/** New campaign flow */
export default function StepperNewCampaignExample() {
  const [current, setCurrent] = useState(1)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', maxWidth: '44rem' }}>
      <Stepper steps={steps} current={current} onStepClick={setCurrent} />
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Button variant="secondary" disabled={current === 0} onClick={() => setCurrent(current - 1)}>Back</Button>
        <Button variant="ink" disabled={current === steps.length - 1} onClick={() => setCurrent(current + 1)}>
          {current < steps.length - 1 ? `Continue to ${steps[current + 1]!.label.toLowerCase()}` : 'Done'}
        </Button>
      </div>
    </div>
  )
}
