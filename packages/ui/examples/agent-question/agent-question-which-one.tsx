'use client'

import { useState } from 'react'
import { AgentQuestion } from '@lithium-design/ui'

const options = [
  { value: 'net', label: 'After refunds', description: 'Matches last month’s report' },
  { value: 'gross', label: 'Before refunds', description: 'Matches the bank' },
]

/** One decision, with another answer allowed */
export default function AgentQuestionWhichOneExample() {
  const [answer, setAnswer] = useState<string>()
  return (
    <div style={{ width: '100%', maxWidth: 460 }}>
      <AgentQuestion question="Which revenue figure should the report use?" options={options} {...(answer ? { answer } : {})} onAnswer={([first], other) => setAnswer(other || options.find((option) => option.value === first)?.label || '')} onSkip={() => setAnswer('After refunds, chosen for you')} />
    </div>
  )
}
