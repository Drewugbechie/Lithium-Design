'use client'

import { useState } from 'react'
import { Button, Tour } from '@lithium-design/ui'

const steps = [
  { title: 'Agents live here', text: 'Each one has a job. Open it to see what it did today.' },
  { title: 'They ask first', text: 'Anything that costs money or reaches a customer waits for you.' },
  { title: 'Stop any time', text: 'Pause an agent and it finishes the step it is on, then waits.' },
]

/** Three steps */
export default function TourStepsExample() {
  const [step, setStep] = useState(0)
  const [open, setOpen] = useState(true)
  return <div style={{ display: 'grid', gap: 14, justifyItems: 'start', minHeight: 200, alignContent: 'start' }}><Button variant="secondary" onClick={() => { setStep(0); setOpen(true) }}>Agents</Button>{open ? <Tour steps={steps} step={step} onStepChange={setStep} onClose={() => setOpen(false)} /> : null}</div>
}
