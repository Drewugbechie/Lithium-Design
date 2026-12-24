'use client'

import { useId, useState } from 'react'
import { cx } from '../cx.js'

export interface AutonomyLevel {
  value: string
  label: string
  /** What the agent does without asking at this level. */
  description: string
}

export interface AutonomyControlProps {
  /** @default 'How much can it do on its own?' */
  label?: string
  /** From most careful to most free. */
  levels?: AutonomyLevel[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
  className?: string
}

const standard: AutonomyLevel[] = [
  { value: 'suggest', label: 'Suggest only', description: 'It drafts. You do everything yourself.' },
  { value: 'ask', label: 'Ask first', description: 'It acts after you approve each step.' },
  { value: 'risky', label: 'Ask when it matters', description: 'It asks before spending, sending or deleting.' },
  { value: 'auto', label: 'On its own', description: 'It finishes the job and reports back.' },
]

/** Sets how far an agent may go before it checks with a person. Says what each level means instead of only naming it. */
export function AutonomyControl({ label = 'How much can it do on its own?', levels = standard, value, defaultValue, onValueChange, disabled, className }: AutonomyControlProps) {
  const name = useId()
  const [internal, setInternal] = useState(defaultValue ?? levels[1]?.value)
  const current = value ?? internal
  const at = levels.findIndex((level) => level.value === current)
  return (
    <fieldset className={cx('li-autonomy', className)} disabled={disabled}>
      <legend className="li-strong">{label}</legend>
      <div className="li-autonomy-levels">
        {levels.map((level, index) => (
          <label key={level.value} data-filled={index <= at || undefined}>
            <input type="radio" className="li-visually-hidden" name={name} value={level.value} checked={level.value === current} onChange={() => { if (value === undefined) setInternal(level.value); onValueChange?.(level.value) }} />
            <i aria-hidden="true" /><span>{level.label}</span>
          </label>
        ))}
      </div>
      <p className="li-copy" aria-live="polite">{levels[at]?.description}</p>
    </fieldset>
  )
}
